import ProjectPage from '@/components/projects/blocks/ProjectPage';
import Hero from '@/components/projects/blocks/Hero';
import Section, { Prose } from '@/components/projects/blocks/Section';
import StatRow from '@/components/projects/blocks/StatRow';
import DataTable from '@/components/projects/blocks/DataTable';
import Callout from '@/components/projects/blocks/Callout';

// Every number on this page comes from the repo's README / results/*.json (H100 80GB, bf16).
const REPO = 'https://github.com/Mack-26/fused-training-kernels';

const efficiency = [
  { op: 'RMSNorm fwd+bwd (H=4096)', eager: '5.6%', compile: '57.6%', liger: '68.4%', triton: '81.6%', cuda: '77.8%' },
  { op: 'SwiGLU fwd+bwd (I=14336)', eager: '52.8%', compile: '92.0%', liger: '91.8%', triton: '92.0%', cuda: '85.7%' },
  { op: 'RoPE fwd (32 q / 8 kv heads)', eager: '8.8%', compile: '78.6%', liger: '86.0%', triton: '86.2%', cuda: '–' },
];
const fce = [
  { m: 'Time (fwd+bwd)', eager: '109.7 ms', compile: '83.1 ms', liger: '95.5 ms', ours: '88.1 ms' },
  { m: 'Peak extra memory', eager: '24.0 GB', compile: '5.1 GB', liger: '1.3 GB', ours: '3.6 GB' },
];
const e2e = [
  { cfg: 'eager', tps: '43,370', mem: '34.6 GB', batch: '8', tpsMax: '45,243' },
  { cfg: 'eager + torch.compile', tps: '60,180', mem: '20.2 GB', batch: '16', tpsMax: '65,280' },
  { cfg: 'Liger-Kernel', tps: '55,209', mem: '18.4 GB', batch: '24', tpsMax: '65,568' },
  { cfg: 'this repo', tps: '59,415', mem: '18.8 GB', batch: '24', tpsMax: '64,988' },
  { cfg: 'this repo + torch.compile', tps: '60,518', mem: '18.8 GB', batch: '24', tpsMax: '66,656' },
];

export default function Page() {
  return (
    <ProjectPage reachOut="Working on training or inference performance? I’d like to hear about it.">
      <Hero
        eyebrow="ML systems · GPU kernels"
        title="Fused Training Kernels"
        subtitle="The memory-bound operations of LLM training (RMSNorm, SwiGLU, RoPE and the cross-entropy over a 128K vocabulary) waste time and memory. I wrote their forward and backward passes by hand in Triton and CUDA C++, then measured them on an H100 against the best existing tools."
        facts={[
          { label: 'Role', value: 'Solo: design, kernels, benchmarks' },
          { label: 'When', value: '2026' },
          { label: 'Stack', value: 'Triton · CUDA C++ · PyTorch · cuBLAS' },
          { label: 'Hardware', value: 'NVIDIA H100 80GB HBM3' },
          { label: 'Code', value: 'GitHub ↗', href: REPO },
        ]}
        media={
          <StatRow
            stats={[
              { value: '81.6%', label: 'of H100 memory bandwidth, RMSNorm fwd+bwd', note: 'torch.compile reaches 57.6%' },
              { value: '1.42×', label: 'faster RMSNorm backward than torch.compile', note: '1.20× faster than Liger-Kernel' },
              { value: '3×', label: 'larger batch than eager in 80 GB', note: '1.5B Llama-style model, loss parity' },
            ]}
          />
        }
      />

      <Section n={1} label="Results" title="Kernel efficiency at Llama-3-8B shapes">
        <DataTable
          caption="Achieved HBM bandwidth as % of the 3.35 TB/s peak, 16K tokens, GPU time from CUDA-graph replay."
          columns={[
            { key: 'op', label: 'Operation' },
            { key: 'eager', label: 'Eager', align: 'right' },
            { key: 'compile', label: 'torch.compile', align: 'right' },
            { key: 'liger', label: 'Liger', align: 'right' },
            { key: 'triton', label: 'Triton (mine)', align: 'right' },
            { key: 'cuda', label: 'CUDA C++ (mine)', align: 'right' },
          ]}
          rows={efficiency}
        />
        <Prose>
          <p>
            SwiGLU and RoPE are simple elementwise ops where every good kernel lands near the bandwidth roof, so
            matching the best is the result. RMSNorm’s backward is where the design matters.
          </p>
        </Prose>
      </Section>

      <Section n={2} label="Engineering deep-dive" title="An RMSNorm backward with no atomics">
        <Prose>
          <p>
            The input gradient is per row, but the weight gradient sums over <em>every</em> row. Atomics on it would
            serialize thousands of blocks on the same addresses. Instead a persistent grid (about two programs per SM)
            walks contiguous row ranges, accumulates its slice of the weight gradient in fp32 registers, and writes one
            partial row; a small buffer is summed at the end. That is where the 1.42× over torch.compile comes from.
          </p>
          <p>
            The CUDA version uses 128-bit vector loads, warp-shuffle reductions and register-cached rows, so the input
            and gradient are read from memory exactly once. Moving from a two-pass shared-memory version to registers
            took the fwd+bwd from 0.323 to 0.268 ms. Triton wins on GPU time; the CUDA extension wins on host overhead
            (11 µs vs 51 µs), which makes it 2.2× faster in wall time at 4K tokens.
          </p>
        </Prose>
      </Section>

      <Section n={3} label="Fused linear + cross-entropy" title="Never materialize 24 GB of logits">
        <DataTable
          caption="16K tokens, H=4096, V=128,256, fwd+bwd, median of 5 interleaved rounds."
          columns={[
            { key: 'm', label: '' },
            { key: 'eager', label: 'Eager', align: 'right' },
            { key: 'compile', label: 'torch.compile', align: 'right' },
            { key: 'liger', label: 'Liger', align: 'right' },
            { key: 'ours', label: 'Mine', align: 'right' },
          ]}
          rows={fce}
        />
        <Prose>
          <p>
            Rows are processed in chunks: one GEMM makes a chunk’s logits, a Triton kernel computes an online
            log-sum-exp and overwrites the logits with their gradient in place, and two GEMMs consume it immediately.
            Chunk size turned out to matter most. Sizing chunks the way Liger does took 95.1 ms on the H100, slower
            than eager, because every chunk re-reads the whole weight-gradient accumulator. Sizing them by a fixed
            logits budget brought the same op to 21.0 ms with half the memory.
          </p>
        </Prose>
        <Callout title="The honest comparison">
          torch.compile is 6% faster here, and Liger uses less memory because it accumulates the 128K × 4096 weight
          gradient in bf16. I accumulate it in fp32 once there are more than four chunks.
        </Callout>
      </Section>

      <Section n={4} label="End to end" title="Training a 1.5B model on one H100">
        <DataTable
          caption="Llama-style 1.5B model, sequence 2048. Tokens/s is the median of 3 runs (spread ≤ 0.5%)."
          columns={[
            { key: 'cfg', label: 'Configuration' },
            { key: 'tps', label: 'Tokens/s, batch 4', align: 'right' },
            { key: 'mem', label: 'Peak memory, batch 4', align: 'right' },
            { key: 'batch', label: 'Largest batch', align: 'right' },
            { key: 'tpsMax', label: 'Tokens/s at that batch', align: 'right' },
          ]}
          rows={e2e}
          highlight={(r) => r.cfg.startsWith('this repo')}
        />
        <Prose>
          <p>
            Against eager: 1.37× the throughput, 46% less memory and a 3× larger batch. With torch.compile on top it
            is the fastest configuration measured. Over 200 steps with the same data and seed, final loss matches eager
            to the fourth decimal (6.27117 vs 6.27129).
          </p>
        </Prose>
      </Section>
    </ProjectPage>
  );
}

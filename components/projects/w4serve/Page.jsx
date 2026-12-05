import ProjectPage from '@/components/projects/blocks/ProjectPage';
import Hero from '@/components/projects/blocks/Hero';
import Section, { Prose } from '@/components/projects/blocks/Section';
import StatRow from '@/components/projects/blocks/StatRow';
import DataTable from '@/components/projects/blocks/DataTable';
import Callout from '@/components/projects/blocks/Callout';

// Every number on this page comes from the repo's README / results/*.json (H100 80GB SXM, Qwen3-8B).
const REPO = 'https://github.com/Mack-26/w4serve';

const parts = [
  { part: 'Quantizer', what: 'AWQ from scratch: activation-aware channel scales folded into the preceding RMSNorm or linear layer, then a per-group clipping search. Writes standard AWQ checkpoints; Qwen3-8B takes about 3 minutes on one H100.' },
  { part: 'Kernels', what: 'Triton W4A16 with fused dequantization: a CUDA-core GEMV for decode, a tensor-core split-K GEMM for medium batches, and dequantize + cuBLAS for prefill, chosen per shape from an offline-tuned table.' },
  { part: 'vLLM plugin', what: 'Loaded through vLLM’s plugin entry point with no fork. The matmul is a torch.library custom op, so it works under vLLM’s torch.compile and CUDA-graph decode path.' },
  { part: 'Router', what: 'OpenAI-compatible streaming proxy over N vLLM replicas with round-robin, least-load and prefix-affinity policies, admission control and Prometheus metrics.' },
];
const accuracy = [
  { m: 'bf16 (unquantized)', ppl: '9.722', gsm: '87.7 ± 0.9' },
  { m: 'w4serve AWQ (mine)', ppl: '10.029', gsm: '86.3 ± 0.9' },
  { m: 'w4serve RTN (no AWQ search)', ppl: '10.145', gsm: '85.7 ± 1.0' },
  { m: 'Qwen/Qwen3-8B-AWQ (official)', ppl: '10.192', gsm: '86.1 ± 1.0' },
];
const e2e = [
  { cfg: 'bf16', b1: '1.697', b8: '1.865', b32: '2.364', tput: '6,961', kv: '365,376' },
  { cfg: 'INT4, w4serve kernel', b1: '1.205', b8: '1.850', b32: '2.533', tput: '6,508', kv: '434,992' },
  { cfg: 'INT4, vLLM Marlin', b1: '1.025', b8: '1.243', b32: '2.127', tput: '4,160', kv: '434,992' },
  { cfg: 'INT4, vLLM AWQ', b1: '8.769', b8: '8.972', b32: '9.484', tput: '5,339', kv: '434,992' },
];
const router = [
  { p: 'round-robin', rps: '41.64', ttft: '0.070', p99: '0.137', tpot: '16.1', hit: '51%' },
  { p: 'least-load', rps: '42.07', ttft: '0.081', p99: '0.206', tpot: '16.1', hit: '51%' },
  { p: 'prefix-affinity', rps: '44.48', ttft: '0.063', p99: '0.345', tpot: '13.0', hit: '69%' },
];

export default function Page() {
  return (
    <ProjectPage reachOut="Working on inference, quantization or serving infrastructure? I’d like to hear about it.">
      <Hero
        eyebrow="ML systems · inference & serving"
        title="w4serve"
        subtitle="INT4 weight-only inference for vLLM, built from the quantizer up, plus a cache-aware router for running several vLLM replicas behind one endpoint. Every number was measured on an H100 with Qwen3-8B, against vLLM’s own kernels."
        facts={[
          { label: 'Role', value: 'Solo: quantizer, kernels, plugin, router' },
          { label: 'When', value: '2026' },
          { label: 'Stack', value: 'Triton · vLLM · PyTorch · cuBLAS' },
          { label: 'Model', value: 'Qwen3-8B on H100 80GB' },
          { label: 'Code', value: 'GitHub ↗', href: REPO },
        ]}
        media={
          <StatRow
            stats={[
              { value: '10.03', label: 'WikiText-2 perplexity at 4 bits', note: 'official Qwen3-8B-AWQ: 10.19, bf16: 9.72' },
              { value: '1.41×', label: 'faster batch-1 generation than bf16', note: '19% more KV-cache capacity' },
              { value: '51% → 77%', label: 'prefix-cache hit rate with affinity routing', note: '4 vLLM replicas' },
            ]}
          />
        }
      />

      <Section n={1} label="What it is" title="Four parts, one checkpoint">
        <Prose>
          <ul>
            {parts.map((x) => (
              <li key={x.part}>
                <strong>{x.part}.</strong> {x.what}
              </li>
            ))}
          </ul>
          <p>
            The checkpoint uses the standard AWQ layout, so the same quantized weights can be served by w4serve’s
            kernel, vLLM’s AWQ kernel or vLLM’s Marlin kernel. Every comparison below uses identical weights.
          </p>
        </Prose>
      </Section>

      <Section n={2} label="Accuracy" title="From-scratch AWQ beats the official checkpoint">
        <DataTable
          caption="Measured through vLLM. Perplexity: WikiText-2 test, 2048-token windows. GSM8K: lm-eval, 5-shot, greedy, all 1,319 problems (± standard error)."
          columns={[
            { key: 'm', label: 'Checkpoint' },
            { key: 'ppl', label: 'WikiText-2 PPL', align: 'right' },
            { key: 'gsm', label: 'GSM8K strict (%)', align: 'right' },
          ]}
          rows={accuracy}
          highlight={(r) => r.m.includes('mine')}
        />
        <Prose>
          <p>
            The scale and clipping search closes 27% of plain rounding’s perplexity gap to bf16. On GSM8K the two
            4-bit checkpoints tie within the error bars. Different kernels on the same checkpoint agree to about
            0.07% in perplexity, an end-to-end check of the Triton kernels against vLLM’s.
          </p>
        </Prose>
      </Section>

      <Section n={3} label="Kernels and end to end" title="Fast at the ends, honest about the middle">
        <Prose>
          <p>
            At batch 1, decoding is limited by reading weights, and INT4 reads 3.8× fewer bytes. The Triton GEMV is
            1.4–1.8× faster than bf16 cuBLAS on every Qwen3-8B layer, about 70–80% of the speed of vLLM’s hand-written
            Marlin kernel. At prefill sizes it dequantizes once and uses cuBLAS, which makes it 1.6–2.0× faster than
            Marlin.
          </p>
        </Prose>
        <DataTable
          caption="vllm bench, same checkpoint: latency for 512 prompt + 256 generated tokens (s); throughput for 1,000 requests of 1,024 + 256 tokens."
          columns={[
            { key: 'cfg', label: 'Configuration' },
            { key: 'b1', label: 'Batch 1 (s)', align: 'right' },
            { key: 'b8', label: 'Batch 8 (s)', align: 'right' },
            { key: 'b32', label: 'Batch 32 (s)', align: 'right' },
            { key: 'tput', label: 'Throughput (tok/s)', align: 'right' },
            { key: 'kv', label: 'KV cache (tokens)', align: 'right' },
          ]}
          rows={e2e}
          highlight={(r) => r.cfg.includes('w4serve')}
        />
        <Callout title="Where Marlin still wins">
          Between 8 and 256 tokens per step the Triton kernels move packed weights at only about 0.8 TB/s, up to 2.5×
          slower than Marlin. Five variants (bit-trick conversion, operand swaps, three repackings) didn’t close it.
          Marlin pre-shuffles weights so each thread’s registers already hold its tensor-core fragment, and Triton’s
          tile-level model doesn’t expose that control.
        </Callout>
      </Section>

      <Section n={4} label="Cache-aware routing" title="Send each conversation back to the replica that has its history">
        <Prose>
          <p>
            Four vLLM replicas serve the INT4 model behind the router. A load generator replays multi-turn chats that
            resend their whole history every turn. With round-robin, the next turn usually lands on a replica that has
            never seen the conversation, so only the shared system prompts hit the prefix cache.
          </p>
        </Prose>
        <DataTable
          caption="Highest load measured: 32 new conversations/s, 1,200 requests per policy. Times in seconds except time per output token (ms)."
          columns={[
            { key: 'p', label: 'Policy' },
            { key: 'rps', label: 'Requests/s', align: 'right' },
            { key: 'ttft', label: 'TTFT p50', align: 'right' },
            { key: 'p99', label: 'TTFT p99', align: 'right' },
            { key: 'tpot', label: 'TPOT p50 (ms)', align: 'right' },
            { key: 'hit', label: 'Prefix-cache hit', align: 'right' },
          ]}
          rows={router}
          highlight={(r) => r.p === 'prefix-affinity'}
        />
        <Prose>
          <p>
            Prefix-affinity raises the hit rate to 69–77% across loads. At the highest load that means 7% more
            requests per second, 17% lower median end-to-end latency and 19% lower median time per output token. The
            cost is the tail: concentrating conversations makes some replicas queue, and p99 time to first token rises
            from 0.14 s to 0.35 s. Every policy met the latency targets for every request.
          </p>
        </Prose>
      </Section>
    </ProjectPage>
  );
}

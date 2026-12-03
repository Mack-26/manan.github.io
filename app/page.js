import s from '@/components/home/home.module.css';
import Intro from '@/components/home/Intro';
import { HomeLists } from '@/components/home/Lists';
import Explore from '@/components/home/Explore';
import Footer from '@/components/home/Footer';

export default function Home() {
  return (
    <main className={s.page}>
      <Intro />
      <HomeLists />
      <Explore />
      <Footer />
    </main>
  );
}

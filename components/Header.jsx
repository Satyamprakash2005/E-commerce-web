import Link from 'next/link';
export default function Header(){
  return (
    <header className="p-4 border-b">
      <nav className="flex gap-4">
        <Link href="/"><a>Home</a></Link>
        <Link href="/dashboard"><a>Dashboard</a></Link>
        <Link href="/admin"><a>Admin</a></Link>
        <Link href="/recommendations"><a>Recommendations</a></Link>
      </nav>
    </header>
  );
}

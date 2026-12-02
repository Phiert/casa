import Link from "next/link"

export default function Home() {
  return (
    <main className="space-y-2 p-8">
      <h1 className="text-2xl font-bold">Imobiliária de casas</h1>
      <Link href="/casas" className="underline">
        Ir para as casas
      </Link>
    </main>
  )
}

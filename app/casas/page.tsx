"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

// API do mockapi (projeto api-frontend, recurso casas)
const url = "https://6b077ff958419b87a43846f2.mockapi.io/casas"

type Casa = {
  id: string
  endereco: string
  numero: string
}

export default function Casas() {
  const [casas, setCasas] = useState<Casa[]>([])
  const [endereco, setEndereco] = useState("")
  const [numero, setNumero] = useState("")
  const [editandoId, setEditandoId] = useState<string | null>(null)
  const [erro, setErro] = useState("")

  // LISTAR (GET)
  async function listar() {
    try {
      const resposta = await fetch(url)
      if (!resposta.ok) throw new Error()
      const dados: Casa[] = await resposta.json()
      setCasas(dados)
    } catch {
      setErro("Erro ao carregar as casas")
    }
  }

  // busca a lista uma vez, quando a página abre ([] = só na primeira vez)
  // (escrito com .then em vez de chamar listar(), senão o ESLint reclama)
  useEffect(() => {
    fetch(url)
      .then((resposta) => resposta.json())
      .then((dados: Casa[]) => setCasas(dados))
      .catch(() => setErro("Erro ao carregar as casas"))
  }, [])

  // CADASTRAR (POST) ou ALTERAR (PUT): só muda o endereço e o método
  async function salvar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault() // não recarrega a página
    if (!endereco.trim() || !numero.trim()) {
      setErro("Preencha endereço e número")
      return
    }
    const destino = editandoId ? `${url}/${editandoId}` : url
    const metodo = editandoId ? "PUT" : "POST"
    try {
      const resposta = await fetch(destino, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ endereco: endereco.trim(), numero: numero.trim() }),
      })
      if (!resposta.ok) throw new Error()
      limpar()
      listar() // busca de novo: a lista fica igual à API
    } catch {
      setErro("Erro ao salvar")
    }
  }

  // EXCLUIR (DELETE)
  async function excluir(id: string) {
    if (!confirm("Excluir esta casa?")) return
    try {
      const resposta = await fetch(`${url}/${id}`, { method: "DELETE" })
      if (!resposta.ok) throw new Error()
      if (editandoId === id) limpar() // apagou o que estava editando
      listar()
    } catch {
      setErro("Erro ao excluir")
    }
  }

  // botão Editar: joga o casa no formulário
  function editar(casa: Casa) {
    setEditandoId(casa.id)
    setEndereco(casa.endereco)
    setNumero(casa.numero)
    setErro("")
  }

  function limpar() {
    setEditandoId(null)
    setEndereco("")
    setNumero("")
    setErro("")
  }

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <h1 className="text-2xl font-bold">Casas</h1>

      <form onSubmit={salvar} className="space-y-3 rounded-lg border p-4">
        <input
          placeholder="Endereço"
          value={endereco}
          onChange={(e) => setEndereco(e.target.value)}
          className="w-full rounded border px-3 py-2"
        />
        <input
          placeholder="Número"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
          className="w-full rounded border px-3 py-2"
        />
        <div className="flex gap-2">
          <Button type="submit">{editandoId ? "Salvar alteração" : "Cadastrar"}</Button>
          {editandoId && (
            <Button type="button" variant="outline" onClick={limpar}>
              Cancelar
            </Button>
          )}
        </div>
        {erro && <p className="text-destructive">{erro}</p>}
      </form>

      <table className="w-full border">
        <thead>
          <tr className="bg-muted">
            <th className="p-2 text-left">Endereço</th>
            <th className="p-2 text-left">Número</th>
            <th className="p-2">Ações</th>
          </tr>
        </thead>
        <tbody>
          {casas.map((casa) => (
            <tr key={casa.id} className="border-t">
              <td className="p-2">{casa.endereco}</td>
              <td className="p-2">{casa.numero}</td>
              <td className="flex justify-end gap-2 p-2">
                <Button variant="outline" onClick={() => editar(casa)}>Editar</Button>
                <Button variant="destructive" onClick={() => excluir(casa.id)}>Excluir</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}

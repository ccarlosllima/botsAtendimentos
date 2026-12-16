import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client'
import { prisma } from '../database/prisma'
interface ClienteInterface {
    id: number,
    name: string,
    limit: number,
    ativo: boolean

}
export interface ResultadoPaginacao {
    data: Cliente[]
    total: number
}

export type DadosCriacaoCliente = Omit<ClienteInterface, "id" | "ativo">
export type DadosAtualizacaoCliente = Partial<Omit<ClienteInterface, "id">>

export class Cliente implements ClienteInterface {
    constructor(
        public id: number,
        public name: string,
        public limit: number,
        public ativo: boolean
    ) { }

}

export function aumentarLimit(cliente: Cliente, valor: number): void {
    cliente.limit += valor
}

export async function buscarCliente(id: number): Promise<Cliente | null> {
    const cliente = await prisma.cliente.findUnique({ where: { id } })
    if (!cliente) {
        return null
    }
    return new Cliente(
        cliente.id,
        cliente.name,
        Number(cliente.limit),
        cliente.ativo
    )
}

export async function buscarClientes(offset: number, limit: number, nome?: string, ativo?: boolean): Promise<ResultadoPaginacao> {
    const where = {
        name: nome,
        ativo: ativo
    }

    const [clientes, total] = await Promise.all([
        prisma.cliente.findMany({
            where,
            skip: offset,
            take: limit
        }),
        prisma.cliente.count({
            where
        })
    ])

    return {
        data: clientes,
        total
    }

}

export async function crearCliente(dados: DadosCriacaoCliente): Promise<Cliente> {
    const registro = await prisma.cliente.create({
        data: {
            name: dados.name,
            limit: dados.limit
        }
    })
    const cliente = new Cliente(
        registro.id,
        registro.name,
        Number(registro.limit),
        registro.ativo
    )
    return cliente
}

export async function atualizarCliente(clienteId: number, dados: DadosAtualizacaoCliente): Promise<Cliente> {
    const cliente = await prisma.cliente.update({
        where: { id: clienteId },
        data: dados
    })
    return new Cliente(
        cliente.id,
        cliente.name,
        Number(cliente.limit),
        cliente.ativo
    )
}

export async function deleteCliente(clienteId: number): Promise<void> {
    await prisma.cliente.delete({
        where: { id: clienteId }
    })
}


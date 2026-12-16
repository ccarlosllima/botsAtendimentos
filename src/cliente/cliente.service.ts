import {
    deleteCliente,
    atualizarCliente,
    buscarCliente,
    buscarClientes,
    crearCliente,
    type DadosCriacaoCliente,
    type Cliente,
    DadosAtualizacaoCliente
}
    from './cliente'

import { AppError } from '../errors/AppError'
import type { ResultadoPaginacao } from './cliente'
import { Prisma } from '../../generated/prisma/client'

export async function crearClienteService(dadosCliente: DadosCriacaoCliente): Promise<Cliente> {
    const cliente = await crearCliente(dadosCliente)
    return cliente
}

export async function buscarClienteService(id: number): Promise<Cliente | null> {
    const cliente = await buscarCliente(id)
    if (!cliente) {
        throw new AppError('Cliente não encontrado', 404)
    }
    return cliente
}

export async function buscarClientesService(page: number, limit: number, name?: string, ativo?: boolean): Promise<ResultadoPaginacao> {
    const offset = calculaOffSet(page, limit)
    return await buscarClientes(offset, limit, name, ativo)
}

export async function atualizaClienteService(id: number, dadosCliente: DadosAtualizacaoCliente): Promise<Cliente> {
    try {
        const Cliente = await atualizarCliente(id, dadosCliente)
        return Cliente
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new AppError('Cliente não encontrado', 404)
        }
        throw error
    }
}

export async function deleteClienteService(id: number): Promise<void> {
    try {
        await deleteCliente(id)
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new AppError('Cliente não encontrado', 404)
        }
        throw error
    }
}

export function calculaOffSet(page: number, limit: number) {
    return (page - 1) * limit
}
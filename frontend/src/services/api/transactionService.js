import { apiClient } from './client'

export const transactionService = {
  async list() {
    const response = await apiClient.get('/transactions')
    if (!Array.isArray(response.data)) {
      throw new Error('The transactions API returned an unexpected response.')
    }
    return response.data
  },

  async create(transaction) {
    const response = await apiClient.post('/transactions', transaction)
    return response.data
  },

  async update(id, transaction) {
    const response = await apiClient.put(`/transactions/${id}`, transaction)
    return response.data
  },

  async remove(id) {
    await apiClient.delete(`/transactions/${id}`)
  },
}

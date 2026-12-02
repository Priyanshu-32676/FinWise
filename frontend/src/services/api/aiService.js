import { apiClient } from './client'

export const aiService = {
  async chat(question, history) {
    const response = await apiClient.post('/ai/chat', { question, history })
    return response.data
  },
}

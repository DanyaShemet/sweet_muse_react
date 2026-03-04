import toast from 'react-hot-toast'
import { AxiosError } from 'axios'

export interface ApiError {
  message: string
  status?: number
  code?: string
}

export const handleApiError = (error: unknown, fallbackMessage = 'Сталася помилка'): void => {
  let errorMessage = fallbackMessage

  if (error instanceof AxiosError) {
    if (error.response?.data?.message) {
      errorMessage = error.response.data.message
    } else if (error.response?.data?.error) {
      errorMessage = error.response.data.error
    } else if (error.message) {
      errorMessage = error.message
    }

    switch (error.response?.status) {
      case 400:
        errorMessage = error.response.data?.message || 'Невірні дані запиту'
        break
      case 401:
        errorMessage = 'Необхідна авторизація'
        break
      case 403:
        errorMessage = 'Недостатньо прав доступу'
        break
      case 404:
        errorMessage = 'Ресурс не знайдено'
        break
      case 422:
        errorMessage = error.response.data?.message || 'Помилка валідації даних'
        break
      case 500:
        errorMessage = 'Внутрішня помилка сервера'
        break
      default:
        if (error.response?.data?.message) {
          errorMessage = error.response.data.message
        }
    }
  } else if (error instanceof Error) {
    errorMessage = error.message
  }

  toast.error(errorMessage)
}

export const handleApiSuccess = (message: string): void => {
  toast.success(message)
}

// Aliases for convenience
export const handleError = handleApiError
export const showSuccess = handleApiSuccess

export const apiErrorHandler = (fallbackMessage?: string) => {
  return (error: unknown) => {
    handleApiError(error, fallbackMessage)
    throw error
  }
}

export const withErrorHandler = async <T>(
  apiCall: () => Promise<T>,
  fallbackMessage?: string
): Promise<T> => {
  try {
    return await apiCall()
  } catch (error) {
    handleApiError(error, fallbackMessage)
    throw error
  }
}

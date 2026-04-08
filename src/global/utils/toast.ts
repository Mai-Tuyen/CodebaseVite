import { toast } from 'react-toastify'

export const toastSuccess = (message: string, duration: number = 3000) => {
  toast.success(message, {
    autoClose: duration
  })
}

export const toastCatchError = (error: any, duration: number = 3000) => {
  toast.error(error.response.data.message, {
    autoClose: duration
  })
}

export const toastInfo = (message: string, duration: number = 3000) => {
  toast.info(message, {
    autoClose: duration
  })
}

export const toastWarning = (message: string, duration: number = 3000) => {
  toast.warning(message, {
    autoClose: duration
  })
}

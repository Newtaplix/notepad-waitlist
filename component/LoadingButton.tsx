import { Loader2 } from 'lucide-react'
import React from 'react'

interface LoadingButtonProps {
    loading: boolean,
    successMessage?: string,
    children?: React.ReactNode,
    isSuccess?: boolean,
    onClick?: () => void,
    type?: "button" | "submit" | "reset",
}

export const LoadingButton = ({loading, successMessage, children, isSuccess}: LoadingButtonProps) => {
  return (
    <button 
    disabled={loading}
    type='submit'
    style={{
        cursor: loading ? 'not-allowed' : 'pointer'
    }}
    className="flex items-center cursor-pointer justify-center button-theme
     text-white p-2 h-fit hover:bg-(--hover-bg-color) px-4 w-40">
       {
         loading ?
          <Loader2 className="animate-spin h-6 w-6 mr-2" />
          :
        isSuccess ? successMessage : children

       }
    </button>
  )
}

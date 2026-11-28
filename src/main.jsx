
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from "sonner";
import {
    QueryClient,
    QueryClientProvider
} from "@tanstack/react-query";
import { AuthProider } from './context/AuthContext.jsx';

const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
    <AuthProider>
        <QueryClientProvider client={queryClient}>

            <BrowserRouter>


                <App />
                <Toaster
                    position="top-right"
                    richColors
                    closeButton
                    duration={3000}
                />


            </BrowserRouter>
        </QueryClientProvider>
    </AuthProider>

)

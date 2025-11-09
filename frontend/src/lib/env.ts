class Env {
    static FRONTEND_URL:string = process.env.NEXT_PUBLIC_FRONTEND_URL as string
    static BACKEND_URL:string = process.env.NEXT_PUBLIC_BACKEND_URL as string
}

export default Env;
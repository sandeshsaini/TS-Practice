import dotenv from "dotenv"
dotenv.config();

function requireEnv(variable: string): string | never {
    if(!process.env[variable]){
        throw new Error(`Enviroment variable ${variable} is required`)
    }
    return process.env[variable]
}

interface Env{
    MONGO_URI:string
}

const ENV : Readonly<Env> = {
    MONGO_URI:requireEnv ("MONGO_URI")
}

export default ENV;
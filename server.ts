import fastify from "fastify";
import { validatorCompiler, serializerCompiler, type ZodTypeProvider, jsonSchemaTransform } from 'fastify-type-provider-zod';
import { fastifySwagger } from '@fastify/swagger';
import { createCourseRote } from "./src/routes/create-course.ts";
import { getCoursesRoute } from "./src/routes/get-courses.ts";
import { getCourseByIdRote } from "./src/routes/get-courses-by-id.ts";
import scalarAPIReference from '@scalar/fastify-api-reference'


const server = fastify({
    logger: {
        transport: {
            target: 'pino-pretty',
            options: {
                translateTime: 'HH:MM:ss Z',
                ignore: 'pid,hostname'
            }
        }
    }
}).withTypeProvider<ZodTypeProvider>()

if(process.env.NODE_ENV === 'development'){
    server.register(fastifySwagger, {
        openapi: {
            info: {
                title: 'Primeira API com Node.js',
                version: '1.0.0'
            }
        },
        transform: jsonSchemaTransform,
    })
    
    server.register(scalarAPIReference,{
        routePrefix: '/docs'
    })
}


server.setSerializerCompiler(serializerCompiler)
server.setValidatorCompiler(validatorCompiler)

server.register(createCourseRote)
server.register(getCoursesRoute)
server.register(getCourseByIdRote)


server.listen({port: 3333}).then(() => {
    console.log('HTTP server running!')
})

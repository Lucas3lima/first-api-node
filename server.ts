import fastify from "fastify";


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
})

const courses = [
    { id: 1, title: 'Curso de Node.js'},
    { id: 2, title: 'Curso de React'},
    { id: 3, title: 'Curso de Java'},
]

server.get('/courses',(request, reply) => {
    return reply.send({ courses })
})


server.listen({port: 3333}).then(() => {
    console.log('HTTP server running!')
})

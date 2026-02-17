const mongoose = require('mongoose')

if (process.argv.length < 5) {
    console.log('Usage: node mongo.js <password> <name> <number>')
    process.exit(1)
}

const password = process.argv[2]
const name = String(process.argv[3])
const number = Number(process.argv[4])

const url = `mongodb+srv://fullstack:${password}@cluster0.6u5nhwv.mongodb.net/phonebook?appName=Cluster0`

mongoose.set('strictQuery', false) // configures how query filters are handled when they contain fields not defined in my schema

mongoose.connect(url, { family: 4 })

const personSchema = new mongoose.Schema({
    name: String,
    number: Number,
})

const Person = mongoose.model('Person', personSchema)

async function main () {
    await mongoose.connect(url)
    console.log('connected to MongoDB')
    
    const person = new Person({ name, number })
    await person.save()
    console.log('person saved')

    const persons = await Person.find({})
    persons.forEach(p => console.log(p))

    await mongoose.connection.close()
    console.log('connection closed')
}

main().catch(error => {
    console.error(error)
    mongoose.connection.close()
})
const mongoose = require('mongoose')

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true,
        validate(value){
            if(value<0){
                throw new Error("cannot be negative")
            }
        }
    },
    category: {
        type: String,
        enum: ['food', 'entertainment', 'bill'],
        required: true
    },
    description: {
        type: String,
        maxlength: [50, 'cannot exceed 50 characters.']
    },
    createdAt: {
        type: Date,
        default: ()=> Date.now()
    },
    updatedAt: {
        type: Date,
        default: ()=> Date.now()    
    },
})

module.exports = mongoose.model('listing', listingSchema)
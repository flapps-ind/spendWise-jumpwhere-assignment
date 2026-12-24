const mongoose = require('mongoose')
const Listing = require('../schemas/listingSchema')

const createListing = async (title, amount, category, description)=>{
    return await Listing.create({
        title,
        amount, 
        category,
        description
    })
}

const deleteListing = async (id)=>{
    return await Listing.findByIdAndDelete(id)
}

const getAllListings = async ()=>{
    return await Listing.find()
}

module.exports = {
    createListing,
    deleteListing,
    getAllListings
}
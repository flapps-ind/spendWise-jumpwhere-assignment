const listingModel = require('../models/listingModel')

const createListing = async (req, res, next)=>{
    try{
        const { title, amount, category, description } = req.body
        if(!title.trim() || !amount || !category) {
            return res.status(400).json(
                { message: "title, amount and category are required" }
            )
        }
        const listing = await listingModel.createListing(title.trim(), amount, category, description.trim())
        res.status(201).json({ listing })
    } catch(err){
        next(err)
    }
}

const getAllListings = async (req, res, next)=>{
    try{
        const listings = await listingModel.getAllListings()
        if(!listings || listings.length === 0) return res.status(200).json({ message: "no listings present" })
        res.status(200).json({ listings })
    } catch(err){
        next(err)
    }
}

const deleteListing = async (req, res, next)=>{
    try{
        const { id } = req.body
        if(!id) return res.status(400).json({ message: "ID required" })
        const deletedListing = await listingModel.deleteListing(id)
        if(!deletedListing) return res.status(200).json({ message: "the listing doesn't exist" })
        res.status(200).json({ deletedListing })
    } catch(err){
        next(err)
    }
}

module.exports = {
    createListing,
    getAllListings,
    deleteListing
}
const VehicleModel = require("../models/VehicleModel")

class VehicleController {

    list(req, res) {
        const vehicles = VehicleModel.getAll()
        res.render("vehicles", { vehicles, editVehicle: null })
    }

    create(req, res) {
        const { brand, model, year } = req.body
        VehicleModel.create(brand, model, year)
        res.redirect("/vehicles")
    }

    delete(req, res) {
        const { id } = req.params
        VehicleModel.delete(id)
        res.redirect("/vehicles")
    }

    edit(req, res) {
        const { id } = req.params
        const vehicles = VehicleModel.getAll()
        const editVehicle = VehicleModel.findById(id)

        if (!editVehicle) {
            return res.redirect("/vehicles")
        }

        res.render("vehicles", { vehicles, editVehicle })
    }

    update(req, res) {
        const { id } = req.params
        const { brand, model, year } = req.body
        VehicleModel.update(id, brand, model, year)
        res.redirect("/vehicles")
    }

    available(req, res) {
        const { id } = req.params
        const vehicle = VehicleModel.findById(id)
        if (vehicle) {
            vehicle.available = !vehicle.available
        }
        res.redirect("/vehicles")
    }

}
module.exports = new VehicleController()
class VehicleModel {
    constructor() {
        this.vehicles = []
    }

    getAll() {
        return this.vehicles
    }

    create(brand, model, year) {
        const vehicle = {
            id: Date.now().toString(),
            brand,
            model,
            year,
            available: true
        }
        this.vehicles.push(vehicle)
        return vehicle
    }
    
    findById(id) {
        return this.vehicles.find(v => v.id === id)
    }

    delete(id) {
        const index = this.vehicles.findIndex(v => v.id === id)

        if (index === -1) {
            return false
        }

        this.vehicles.splice(index, 1)
        return true
    }

    update(id, brand, model, year) {
        const vehicle = this.findById(id)

        if (!vehicle) {
            return false
        }

        vehicle.brand = brand
        vehicle.model = model
        vehicle.year = year
        return true
    }

}

module.exports = new VehicleModel()
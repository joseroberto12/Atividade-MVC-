const OrderModel = require("../models/OrderModel")
const ClientModel = require("../models/ClientModel")
const VehicleModel = require("../models/VehicleModel")

class OrderController {

    list(req, res) {
        const orders = OrderModel.getAll()
        const clients = ClientModel.getAll()
        const vehicles = VehicleModel.getAll()
        const ordersWithDetails = orders.map(order => {
            const client = clients.find(c => c.id === order.clientId)
            const vehicle = vehicles.find(v => v.id === order.vehicleId)

            return {
                ...order,
                clientName: client ? client.name : "Cliente não encontrado",
                vehicleName: vehicle
                    ? `${vehicle.brand} - ${vehicle.model} - ${vehicle.year}`
                    : "Veículo não encontrado"
            }
        })
        const error = req.query.error || ""
        const success = req.query.success || ""
        res.render("orders", {
            orders: ordersWithDetails,
            clients,
            vehicles,
            error,
            success
        })
    }

    create(req, res) {
        const { clientId, vehicleId } = req.body
        const vehicle = VehicleModel.findById(vehicleId)

        if (!vehicle) {
            return res.redirect("/orders?error=Veiculo%20nao%20encontrado")
        }

        if (vehicle.available === false) {
            return res.redirect("/orders?error=Veiculo%20indisponivel%20para%20venda")
        }

        OrderModel.create(clientId, vehicleId)
        vehicle.available = false
        res.redirect("/orders?success=Pedido%20criado%20com%20sucesso")
    }
}

module.exports = new OrderController()


export const createOrder = async (req, res) => {
  // ton code
};

export const getOrders = async (req, res) => {
  // ton code
};

export const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;
    res.json({ message: 'Commande annulée', orderId: id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
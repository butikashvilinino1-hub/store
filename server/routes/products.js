import express from 'express';
import mongoose from 'mongoose';
import Product from '../models/Product.js';

const router = express.Router();

function buildProductPayload(body = {}, { partial = false } = {}) {
  const payload = {};

  if (!partial || body.name !== undefined) {
    payload.name = body.name;
  }
  if (!partial || body.price !== undefined) {
    payload.price = body.price;
  }
  if (!partial || body.inStock !== undefined) {
    payload.inStock = body.inStock === undefined ? true : Boolean(body.inStock);
  }

  return payload;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

router.get('/', async (req, res) => {
  const { search } = req.query;
  const filter =
    typeof search === 'string' && search.trim()
      ? { name: { $regex: escapeRegex(search.trim()), $options: 'i' } }
      : {};

  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.json(products);
});

router.post('/', async (req, res) => {
  try {
    const product = await Product.create(buildProductPayload(req.body));
    res.status(201).json(product);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({ message: err.message });
    }
    throw err;
  }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'არასწორი პროდუქტის ID' });
  }

  try {
    const updated = await Product.findByIdAndUpdate(
      id,
      buildProductPayload(req.body, { partial: true }),
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'პროდუქტი ვერ მოიძებნა' });
    }

    res.json(updated);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({ message: err.message });
    }
    throw err;
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'არასწორი პროდუქტის ID' });
  }

  const deleted = await Product.findByIdAndDelete(id);
  if (!deleted) {
    return res.status(404).json({ message: 'პროდუქტი ვერ მოიძებნა' });
  }

  res.json({ message: 'პროდუქტი წაიშალა', id: deleted._id });
});

export default router;

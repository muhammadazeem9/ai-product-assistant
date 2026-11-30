import {
  generateDescriptionSchema,
  updateProductStatusSchema,
  updateProductSchema,
  productQuerySchema,
} from "../validators/product.validator.js";
import {
  createProductDraft,
  updateProductStatus,
  getProducts,
  getProductById,
  deleteProduct,
} from "../services/product.service.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/appError.js";
import { updateProduct as updateProductService } from "../services/product.service.js";

export const products = asyncHandler(async (req, res) => {
  const validation = productQuerySchema.safeParse(req.query);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid product query parameters",
      errors: validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  const result = await getProducts(validation.data);

  return res.status(200).json({
    success: true,
    message: "Products retrieved successfully",
    data: result,
  });
});

export const generateDescription = asyncHandler(async (req, res) => {
  const validation = generateDescriptionSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid product information",
      errors: validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  const product = await createProductDraft(validation.data);

  res.status(201).json({
    success: true,
    message: "Product created successfully as a draft",
    data: { product },
  });
});

export const changeProductStatus = asyncHandler(async (req, res) => {
  const validation = updateProductStatusSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid product status",
      errors: validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  const product = await updateProductStatus(
    req.params.id,
    validation.data.status,
  );

  return res.status(200).json({
    success: true,
    message: `Product ${product.status} successfully`,
    data: { product },
  });
});

export const editProduct = asyncHandler(async (req, res) => {
  // 1. Validate incoming data
  const validationResult = updateProductSchema.safeParse(req.body);

  if (!validationResult.success) {
    throw new AppError("Invalid product update data", 400);
  }

  // 2. Update product through service layer
  const product = await updateProductService(
    req.params.id,
    validationResult.data,
  );

  // 3. Return response
  res.status(200).json({
    success: true,
    message: "Product updated successfully",
    data: {
      product,
    },
  });
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await getProductById(req.params.id);
  res.status(200).json({
    success: true,
    message: "Product retreived successfully",
    data: {
      product,
    },
  });
});
export const delProduct = asyncHandler(async (req, res) => {
  const product = await deleteProduct(req.params.id);
  res.status(200).json({
    success: true,
    message: "Product delete successfully",
    data: {
      product,
    },
  });
});

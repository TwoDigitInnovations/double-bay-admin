import { Api, ApiFormData } from "@/services/service";
import {
  setProducts,
  setProduct,
  setTotal,
  setLoading,
  setError,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../slices/productSlice";

export const fetchProducts = (params = {}, router) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const { page = 1, limit = 20, search, status } = params;
    const query = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (search) query.set("search", search);
    if (status) query.set("status", status);

    const res = await Api("get", `products?${query.toString()}`, "", router);
    if (res?.status) {
      dispatch(setProducts(res.data?.data || []));
      dispatch(setTotal(res.data?.pagination?.total || 0));
    }
    return res;
  } catch (err) {
    dispatch(setError(err?.message || "Failed to fetch products"));
    return null;
  } finally {
    dispatch(setLoading(false));
  }
};

// Lookup for pickers (e.g. the collection product picker). Deliberately not a
// thunk — it must not overwrite the products list the products page is showing.
export const searchProducts = async (params = {}, router) => {
  try {
    const qs = new URLSearchParams(
      Object.entries({ limit: 20, ...params }).reduce((acc, [k, v]) => {
        if (v !== undefined && v !== null && v !== "") acc[k] = v;
        return acc;
      }, {}),
    ).toString();
    const res = await Api("get", `products?${qs}`, "", router);
    if (!res?.status) return [];
    return res.data?.data || res.data || [];
  } catch {
    return [];
  }
};

export const fetchProductById = (id, router) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const res = await Api("get", `products/${id}`, "", router);
    if (res?.status) {
      dispatch(setProduct(res.data?.data || res.data));
    }
    return res;
  } catch (err) {
    dispatch(setError(err?.message));
    return null;
  } finally {
    dispatch(setLoading(false));
  }
};

export const fetchProductBySlug = (slug, router) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const res = await Api("get", `products/slug/${slug}`, "", router);
    if (res?.status) {
      dispatch(setProduct(res.data?.data || res.data));
    }
    return res;
  } catch (err) {
    dispatch(setError(err?.message));
    return null;
  } finally {
    dispatch(setLoading(false));
  }
};

export const fetchPublicProducts = (router) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const res = await Api("get", "products/public", "", router);
    if (res?.status) {
      dispatch(setProducts(res.data?.data || res.data || []));
    }
    return res;
  } catch (err) {
    dispatch(setError(err?.message));
    return null;
  } finally {
    dispatch(setLoading(false));
  }
};

export const fetchFeaturedProducts = (router) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const res = await Api("get", "products/featured", "", router);
    if (res?.status) {
      dispatch(setProducts(res.data?.data || res.data || []));
    }
    return res;
  } catch (err) {
    dispatch(setError(err?.message));
    return null;
  } finally {
    dispatch(setLoading(false));
  }
};

export const createProduct = (data, router) => async (dispatch) => {
  try {
    const res = await ApiFormData("post", "products", data, router);
    if (res?.status) {
      dispatch(addProduct(res.data?.data || res.data));
    }
    return res;
  } catch (err) {
    throw err;
  }
};

export const updateProductById = (id, data, router) => async (dispatch) => {
  try {
    const res = await ApiFormData("put", `products/${id}`, data, router);
    if (res?.status) {
      dispatch(updateProduct(res.data?.data || res.data));
    }
    return res;
  } catch (err) {
    throw err;
  }
};

export const deleteProductById = (id, router) => async (dispatch) => {
  try {
    const res = await Api("delete", `products/${id}`, "", router);
    if (res?.status) {
      dispatch(deleteProduct(id));
    }
    return res;
  } catch (err) {
    throw err;
  }
};

export const updateProductStock = (id, data, router) => async (dispatch) => {
  try {
    const res = await Api("patch", `products/${id}/stock`, data, router);
    if (res?.status) {
      dispatch(updateProduct(res.data?.data || res.data));
    }
    return res;
  } catch (err) {
    throw err;
  }
};

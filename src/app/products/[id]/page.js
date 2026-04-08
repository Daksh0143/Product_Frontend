"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
    Box,
    TextField,
    Button,
    Autocomplete,
    Typography,
    CircularProgress,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import axiosInstance from "@/lib/axios";
import { toast } from "react-toastify";

// Validation schema
const productSchema = Yup.object().shape({
    name: Yup.string()
        .min(2, "Name must be at least 2 characters")
        .max(100, "Name too long")
        .required("Name is required"),
    description: Yup.string().max(500, "Description too long (max 500 chars)"),
    quantity: Yup.number()
        .min(0, "Quantity cannot be negative")
        .integer("Quantity must be a whole number")
        .required("Quantity is required"),
    categories: Yup.array()
        .min(1, "Please select at least one category")
        .required("Category is required"),
});

function ProductFormPage() {
    const router = useRouter();

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch categories
    useEffect(() => {
        axiosInstance
            .get("/categories")
            .then((res) => {
                setCategories(res.data.data || []);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    // Formik setup
    const formik = useFormik({
        initialValues: {
            name: "",
            description: "",
            quantity: "",
            categories: [],
        },
        validationSchema: productSchema,
        onSubmit: async (values, { setSubmitting }) => {
            console.log("values", values)
            try {
                const payload = {
                    ...values,
                    categories: values.categories.map((c) => c._id),
                };

                await axiosInstance.post("/products/create", payload).then((result) => {
                    toast.success(result.data.message)
                }).catch((err) => {
                    console.log("error", err)
                });
                router.push("/products");
            } catch (err) {
                console.error(err);
                toast.error(err.response?.data?.message || "Error creating product");
            } finally {
                setSubmitting(false);
            }
        },
    });


    if (loading) {
        return (
            <Box display="flex" justifyContent="center" mt={10}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box p={3} maxWidth={600} mx="auto">
            <Typography variant="h5" mb={3}>
                Create Product
            </Typography>

            <form onSubmit={formik.handleSubmit}>
                <TextField
                    fullWidth
                    margin="normal"
                    label="Name"
                    name="name"

                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.name && Boolean(formik.errors.name)}
                    helperText={formik.touched.name && formik.errors.name}
                />

                <TextField
                    fullWidth
                    margin="normal"
                    label="Description"
                    name="description"
                    multiline
                    minRows={3}
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                        formik.touched.description &&
                        Boolean(formik.errors.description)
                    }
                    helperText={
                        formik.touched.description && formik.errors.description
                    }
                />

                <TextField
                    fullWidth
                    margin="normal"
                    label="Quantity"
                    name="quantity"
                    type="number"
                    value={formik.values.quantity}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                        formik.touched.quantity && Boolean(formik.errors.quantity)
                    }
                    helperText={
                        formik.touched.quantity && formik.errors.quantity
                    }
                />

                <Autocomplete
                    multiple
                    options={categories} // empty initially
                    disabled={loading} // disable until loaded
                    getOptionLabel={(option) => option.name || ""}
                    isOptionEqualToValue={(option, value) => option._id === value._id}
                    value={formik.values.categories.map(cat =>
                        categories.find(c => c._id === cat._id) || cat
                    )}
                    onChange={(_, newValue) => formik.setFieldValue("categories", newValue || [])}
                    onBlur={() => formik.setFieldTouched("categories", true)}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            label="Categories"
                            margin="normal"

                            error={formik.touched.categories && Boolean(formik.errors.categories)}
                            helperText={formik.touched.categories && formik.errors.categories}
                            InputProps={{
                                ...params.InputProps,
                                endAdornment: (
                                    <>
                                        {loading ? <CircularProgress size={20} /> : null}
                                        {params.InputProps.endAdornment}
                                    </>
                                ),
                            }}
                        />
                    )}
                />
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    sx={{ mt: 3 }}
                    disabled={formik.isSubmitting}
                >
                    {formik.isSubmitting ? (
                        <CircularProgress size={24} />
                    ) : (
                        "Create Product"
                    )}
                </Button>
            </form>
        </Box>
    );
}

export default ProductFormPage;
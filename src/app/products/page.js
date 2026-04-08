"use client";
import ProductFilters from '@/components/ProductFilter'
import ProductTable from '@/components/ProductTable'
import useDebounce from '@/hooks/useDebounce';
import axiosInstance from '@/lib/axios';
import { AppBar, Button, Grid, Pagination, Stack, Toolbar, Typography, useTheme } from '@mui/material'
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'


const Products = () => {
    const router = useRouter()
    const [products, setProducts] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [filters, setFilters] = useState({
        search: "",
        categories: [],
        page: 1,
        limit: 10,
    });
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);

    const theme = useTheme();

    const debouncedSearch = useDebounce(filters.search, 500);


    const fetchProducts = async () => {
        try {
            setLoading(true);

            const res = await axiosInstance.get("/products/list", {
                params: {
                    ...filters,
                    search: debouncedSearch,
                    categories: filters.categories.join(","),
                },
            });

            setProducts(res.data.data.products);
            setPagination(res.data.data.pagination); // store backend pagination
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    console.log("Pagination==>", pagination)





    useEffect(() => {
        fetchProducts();
    }, [debouncedSearch, filters.categories, filters.page]);



    return (
        <Grid container>
            <Grid size={{ xs: 12 }} display={"flex"} justifyContent={"space-between"} p={2} >
                <Typography variant="h6">
                    Product Listing
                </Typography>


                <Button variant='contained' onClick={() => router.push("/products/create")}>
                    Add Product
                </Button>
            </Grid>
            <Grid size={{ xs: 12 }} p={2}>
                <ProductFilters filters={filters} setFilters={setFilters} />
                <ProductTable products={products} loading={loading} setProducts={setProducts} />

                {pagination && (
                    <Grid size={{ xs: 12 }} display={"flex"} justifyContent={"flex-end"}>

                        <Pagination
                            page={pagination.page}
                            count={pagination.totalPages}
                            onChange={(_, page) =>
                                setFilters((prev) => ({ ...prev, page }))
                            }
                            sx={{ mt: 2 }}
                        />
                    </Grid>
                )}
            </Grid>
        </Grid>
    )
}

export default Products
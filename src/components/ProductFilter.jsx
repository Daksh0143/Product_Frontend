"use client";

import { Box, TextField, Autocomplete } from "@mui/material";
import { useEffect, useState } from "react";
import axiosInstance from "@/lib/axios";

function ProductFilters({ filters, setFilters }) {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        axiosInstance.get("/categories").then((res) => {
            console.log("RESPONSE", res)
            setCategories(res.data.data);
        });
    }, []);

    return (
        <Box display="flex" alignItems={"center"} mr={2} gap={2} mt={2}>
            {/* Search */}
            <TextField
                label="Search"
                size="small"
                value={filters.search}
                onChange={(e) =>
                    setFilters((prev) => ({
                        ...prev,
                        search: e.target.value,
                        page: 1,
                    }))
                }
            />

            {/* Category Multi-select */}
            <Autocomplete
                multiple
                size="small"
                options={categories}
                getOptionLabel={(option) => option.name || ""}
                onChange={(_, value) =>
                    setFilters((prev) => ({
                        ...prev,
                        categories: value.map((v) => v._id),
                        page: 1,
                    }))
                }
                renderInput={(params) => (
                    <TextField {...params} label="Categories" />
                )}
                sx={{ width: 300 }}
            />
        </Box>
    );
}


export default ProductFilters
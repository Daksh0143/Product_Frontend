import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Chip,
    IconButton
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import moment from "moment";
import axiosInstance from "@/lib/axios";

const formattedData = (date) => {
    return moment(date).format('MMMM Do YYYY, h:mm:ss a');
}

function ProductTable({ products, setProducts }) {

    const onHandleDelete = (id) => {
        axiosInstance.delete(`/products/${id}`).then((res) => {
            axiosInstance.get('/products/list').then((res) => {
                setProducts(res.data.data.products)
            })
        })
    }
    return (
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Categories</TableCell>
                    <TableCell>Quantity</TableCell>
                    <TableCell>Added On</TableCell>
                    <TableCell>Delete</TableCell> {/* New Delete Column */}
                </TableRow>
            </TableHead>

            <TableBody>
                {products.map((product) => (
                    <TableRow key={product._id}>
                        <TableCell>{product.name}</TableCell>
                        <TableCell>
                            {product.categories.map((cat) => (
                                <Chip
                                    key={cat._id}
                                    label={cat.name}
                                    size="small"
                                    sx={{ mr: 0.5 }}
                                />
                            ))}
                        </TableCell>
                        <TableCell>{product.quantity}</TableCell>
                        <TableCell>
                            {formattedData(product.createdAt)}
                        </TableCell>
                        <TableCell>
                            <IconButton
                                color="error"
                                onClick={() => onHandleDelete(product._id)}
                            >
                                <DeleteIcon />
                            </IconButton>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

export default ProductTable;

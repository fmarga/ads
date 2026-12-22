import formatDate from '../../utils/formatDate'
import { TableCell, TableRow, IconButton } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'

function SerieRow({ serie, onDelete, onEdit }) {
    return (
        <TableRow hover>
            <TableCell>{serie.title}</TableCell>
            <TableCell>{serie.seasons}</TableCell>
            <TableCell>{formatDate(serie.releaseDate)}</TableCell>
            <TableCell>{serie.director}</TableCell>
            <TableCell>{serie.production}</TableCell>
            <TableCell>{serie.category}</TableCell>
            <TableCell>{formatDate(serie.watchedAt)}</TableCell>
            <TableCell align="right">
                <IconButton aria-label="Editar" onClick={() => onEdit(serie)}>
                    <EditIcon />
                </IconButton>
                <IconButton
                    aria-label="Excluir"
                    color="error"
                    onClick={() => {
                        if (window.confirm('Excluir esta série?')) {
                            onDelete(serie.id)
                        }
                    }}
                >
                    <DeleteIcon />
                </IconButton>
            </TableCell>
            
        </TableRow>
    )
}

export default SerieRow;
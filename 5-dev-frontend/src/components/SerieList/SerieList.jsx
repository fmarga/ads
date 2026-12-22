import SerieRow from '../SerieRow/SerieRow'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material'

function SerieList({ series, onDelete, onEdit }) {
    if (series.length === 0) {
        return <p>Nenhuma série cadastrada</p>
    }
    return (
        <TableContainer component={Paper} variant="outlined">
            <Table size="small">
                <TableHead>
                    <TableRow>
                        <TableCell>Título</TableCell>
                        <TableCell>Temporadas</TableCell>
                        <TableCell>Ano de lançamento</TableCell>
                        <TableCell>Diretor</TableCell>
                        <TableCell>Produção</TableCell>
                        <TableCell>Categoria</TableCell>
                        <TableCell>Assistido em</TableCell>
                        <TableCell align="center">Ações</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {series.map(serie => (
                        <SerieRow key={serie.id} serie={serie} onDelete={onDelete} onEdit={onEdit} />
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default SerieList;
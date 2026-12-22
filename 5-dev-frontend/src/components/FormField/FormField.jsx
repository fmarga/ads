import { TextField } from '@mui/material'

function FormField({ label, name, value, error, onChange, type = 'text', ...rest }) {
    return (
        <TextField
            id={name}
            name={name}
            label={label}
            type={type}
            value={value}
            onChange={onChange}
            error={Boolean(error)}
            helperText={error ?? ' '}
            fullWidth
            slotProps={{
                htmlInput: rest,
                inputLabel: type === 'date' ? { shrink: true } : undefined,
            }}
        />
    )
}

export default FormField;
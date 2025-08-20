import { useEffect } from 'react'
import { Box, Stack, Typography, TextField } from '@mui/material'
import useFormData from "../store/formStore";

function PersonalInfo() {
    const formData = useFormData(state => state.formData);
    const changeFormData = useFormData(state => state.changeFormData);
    const errors = useFormData(state => state.errors);

    return (
        <Box>
            {/* 標題 */}
            <Typography
                variant="h2"
                color="text.main"
                fontWeight={700}
                fontSize={36}
                marginBottom={1}
            >
                Personal info
            </Typography>

            {/* 副標題 */}
            <Typography
                variant="h2"
                color="text.secondary"
                fontWeight={500}
                fontSize={16}
                letterSpacing={1}
            >
                Please provide your name, email address, and phone number.
            </Typography>

            <Stack marginTop={5} spacing={4}>
                {/* 姓名 */}
                <Stack spacing={1}>
                    <Typography color="text.main" fontSize={14} fontWeight={500}>Name</Typography>
                    <TextField
                        fullWidth
                        onChange={(event) => { changeFormData({ key: 'name', value: event.target.value }) }}
                        value={formData.name}
                        placeholder='e.g. John Doe'
                        size='small'
                        error={errors.name}
                        helperText={errors.name}
                    />
                </Stack>

                {/* 信箱 */}
                <Stack spacing={1}>
                    <Typography color="text.main" fontSize={14} fontWeight={500}>Email Address</Typography>
                    <TextField
                        fullWidth
                        onChange={(event) => { changeFormData({ key: 'email', value: event.target.value }) }}
                        value={formData.email}
                        placeholder='e.g. stephenking@lorem.com'
                        size='small'
                        error={errors.email}
                        helperText={errors.email}
                    />
                </Stack>

                {/* Phone */}
                <Stack spacing={1}>
                    <Typography color="text.main" fontSize={14} fontWeight={500}>Phone Number</Typography>
                    <TextField
                        onChange={(event) => { changeFormData({ key: 'phone', value: event.target.value }) }}
                        value={formData.phone}
                        placeholder='e.g. +1234567890'
                        fullWidth
                        size='small'
                        error={errors.phone}
                        helperText={errors.phone}
                    />
                </Stack>
            </Stack>
        </Box>
    )
}

export default PersonalInfo
import { Box, Stack, Typography, Checkbox } from '@mui/material'
import useFormData from "../store/formStore";

function PickAddOns() {
    const Additional = useFormData(state => state.Additional);
    const isMonthly = useFormData(state => state.isMonthly);
    const changeAdditional = useFormData(state => state.changeAdditional);

    const selected = {
        bgcolor: 'background.selected',
        border: 1,
        borderColor: 'primary.main',
        borderRadius: 2,
    }
    const unSelected = {
        bgcolor: 'white',
        border: 1,
        borderColor: 'text.secondary',
        borderRadius: 2,
        cursor: 'pointer',
        ':hover': { borderColor: 'primary.main' }
    }

    return (
        <Box>
            <Typography
                variant="h2"
                color="text.main"
                fontWeight={700}
                fontSize={36}
                marginBottom={1}
            >
                Pick add-ons
            </Typography>

            {/* 副標題 */}
            <Typography
                variant="h2"
                color="text.secondary"
                fontWeight={500}
                fontSize={16}
                letterSpacing={1}
            >
                Add-ons help enhance your gaming experience.
            </Typography>

            <Stack
                width={'100%'}
                marginTop={5}
                spacing={2}
            >
                {/* Online service */}
                <Stack
                    direction={'row'}
                    justifyContent={'space-between'}
                    alignItems={'center'}
                    size={{ xs: 12, md: 4 }}
                    padding={2}
                    sx={{ ...Additional.onlineService ? selected : unSelected }}
                >
                    <Stack direction={'row'} spacing={2}>
                        <Checkbox
                            checked={Additional.onlineService}
                            onClick={() => { changeAdditional('onlineService') }}
                        />
                        <Stack direction={'column'} alignItems={'start'}>
                            <Typography fontSize={16} color="text.main" fontWeight={700}>Online service</Typography>
                            <Typography fontSize={14} color="text.secondary" fontWeight={700}>Access to multiplayer games</Typography>
                        </Stack>
                    </Stack>
                    <Typography color="primary">
                        {isMonthly
                            ? '+$1/mo'
                            : '+$10/yr'
                        }
                    </Typography>
                </Stack>

                {/* 儲存空間 */}
                <Stack
                    direction={'row'}
                    justifyContent={'space-between'}
                    alignItems={'center'}
                    size={{ xs: 12, md: 4 }}
                    padding={2}
                    sx={{ ...Additional.largeStroage ? selected : unSelected }}
                >
                    <Stack direction={'row'} spacing={2}>
                        <Checkbox
                            checked={Additional.largeStroage}
                            onClick={() => { changeAdditional('largeStroage') }}
                        />
                        <Stack direction={'column'} alignItems={'start'}>
                            <Typography fontSize={16} color="text.main" fontWeight={700}>Larger storage</Typography>
                            <Typography fontSize={14} color="text.secondary" fontWeight={700}>Extra 1TB of cloud save</Typography>
                        </Stack>
                    </Stack>
                    <Typography color="primary">
                        {isMonthly
                            ? '+$2/mo'
                            : '+$20/yr'
                        }
                    </Typography>
                </Stack>

                {/* 自定義資料 */}
                <Stack
                    direction={'row'}
                    justifyContent={'space-between'}
                    alignItems={'center'}
                    size={{ xs: 12, md: 4 }}
                    padding={2}
                    sx={{ ...Additional.customizableProfile ? selected : unSelected }}
                >
                    <Stack direction={'row'} spacing={2}>
                        <Checkbox
                            checked={Additional.customizableProfile}
                            onClick={() => { changeAdditional('customizableProfile') }}
                        />
                        <Stack direction={'column'} alignItems={'start'}>
                            <Typography fontSize={16} color="text.main" fontWeight={700}>Customizable profile</Typography>
                            <Typography fontSize={14} color="text.secondary" fontWeight={700}>Custom theme on your profile</Typography>
                        </Stack>
                    </Stack>
                    <Typography color="primary">
                        {isMonthly
                            ? '+$1/mo'
                            : '+$20/yr'
                        }
                    </Typography>
                </Stack>
            </Stack>
        </Box >
    )
}

export default PickAddOns
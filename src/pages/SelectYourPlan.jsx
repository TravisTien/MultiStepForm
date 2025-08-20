import { Box, Stack, Typography, Grid, Switch } from '@mui/material'
import advanced from "../assets/icon-advanced.svg";
import pro from "../assets/icon-pro.svg";
import arcade from "../assets/icon-arcade.svg";

import useFormData from "../store/formStore";

function SelectYourPlan() {
    const plan = useFormData(state => state.plan);
    const isMonthly = useFormData(state => state.isMonthly);
    const changePlan = useFormData(state => state.changePlan);
    const toggleIsMonthly = useFormData(state => state.toggleIsMonthly);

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
                Select your plan
            </Typography>

            {/* 副標題 */}
            <Typography
                variant="h2"
                color="text.secondary"
                fontWeight={500}
                fontSize={16}
                letterSpacing={1}
            >
                You have the option of monthly or yearly billing.
            </Typography>

            {/* 方案 */}
            <Grid
                container
                width={'100%'}
                marginTop={5}
                spacing={5}
            >
                {/* Arcade */}
                <Grid
                    size={{
                        xs: 12,
                        md: 4
                    }}
                    height={{ xs: 'auto', md: 160 }}
                    padding={2}
                    onClick={() => changePlan('arcade')}
                    sx={{ ...(plan === 'arcade' ? selected : unSelected) }}
                >
                    <Stack
                        height={'100%'}
                        direction={{
                            xs: 'row',
                            md: 'column'
                        }}
                        justifyContent={{
                            xs: 'start',
                            md: 'space-between'
                        }}
                        alignItems={'start'}
                        spacing={{
                            xs: 2,
                            md: 0
                        }}
                    >
                        <img src={arcade} alt="" />
                        <Box>
                            <Typography fontSize={16} color="text.main" fontWeight={700}>Arcade</Typography>
                            {isMonthly
                                ? (<>
                                    <Typography fontSize={14} color="text.secondary" fontWeight={500}>
                                        $90 / yr
                                    </Typography>
                                    <Typography fontSize={14} color="text.main" fontWeight={500}>
                                        2 months free
                                    </Typography>
                                </>)
                                : (
                                    <Typography fontSize={14} color="text.secondary" fontWeight={500}>
                                        $9 / mo
                                    </Typography>
                                )
                            }

                        </Box>
                    </Stack>
                </Grid>

                {/* Advanced */}
                <Grid
                    size={{ xs: 12, md: 4 }}
                    height={{ xs: 'auto', md: 160 }}
                    padding={2}
                    onClick={() => changePlan('advanced')}
                    sx={{ ...(plan === 'advanced' ? selected : unSelected) }}
                >
                    <Stack
                        height={'100%'}
                        direction={{
                            xs: 'row',
                            md: 'column'
                        }}
                        justifyContent={{
                            xs: 'start',
                            md: 'space-between'
                        }}
                        alignItems={'start'}
                        spacing={{
                            xs: 2,
                            md: 0
                        }}
                    >
                        <img src={advanced} alt="" />
                        <Box>
                            <Typography fontSize={16} color="text.main" fontWeight={700}>Advanced</Typography>
                            {isMonthly
                                ? (<>
                                    <Typography fontSize={14} color="text.secondary" fontWeight={500}>
                                        $120 / yr
                                    </Typography>
                                    <Typography fontSize={14} color="text.main" fontWeight={500}>
                                        2 months free
                                    </Typography>
                                </>)
                                : (
                                    <Typography fontSize={14} color="text.secondary" fontWeight={500}>
                                        $12 / mo
                                    </Typography>
                                )
                            }

                        </Box>
                    </Stack>
                </Grid>

                {/* Pro */}
                <Grid
                    size={{ xs: 12, md: 4 }}
                    height={{ xs: 'auto', md: 160 }}
                    padding={2}
                    onClick={() => changePlan('pro')}
                    sx={{ ...(plan === 'pro' ? selected : unSelected) }}
                >
                    <Stack
                        height={'100%'}
                        direction={{
                            xs: 'row',
                            md: 'column'
                        }}
                        justifyContent={{
                            xs: 'start',
                            md: 'space-between'
                        }}
                        alignItems={'start'}
                        spacing={{
                            xs: 2,
                            md: 0
                        }}
                    >
                        <img src={pro} alt="" />
                        <Box>
                            <Typography fontSize={16} color="text.main" fontWeight={700}>Pro</Typography>
                            {isMonthly
                                ? (<>
                                    <Typography fontSize={14} color="text.secondary" fontWeight={500}>
                                        $150 / yr
                                    </Typography>
                                    <Typography fontSize={14} color="text.main" fontWeight={500}>
                                        2 months free
                                    </Typography>
                                </>)
                                : (
                                    <Typography fontSize={14} color="text.secondary" fontWeight={500}>
                                        $15 / mo
                                    </Typography>
                                )
                            }

                        </Box>
                    </Stack>
                </Grid>
            </Grid>

            <Stack
                marginTop={4}
                direction={'row'}
                justifyContent={'center'}
                alignItems={'center'}
                paddingY={1}
                sx={{
                    bgcolor: 'background.selected',
                    borderRadius: 3
                }}
            >
                <Typography color="text.main" fontWeight={700} >Monthly</Typography>
                <Switch
                    checked={isMonthly}
                    onClick={toggleIsMonthly}
                />
                <Typography color="text.main" fontWeight={700} >Yearly</Typography>
            </Stack>
        </Box >
    )
}

export default SelectYourPlan
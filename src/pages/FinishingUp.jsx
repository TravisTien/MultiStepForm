import React, { useEffect, useState } from 'react'
import { Box, Stack, Typography, Popover, Button } from '@mui/material'
import useFormData from "../store/formStore";

function FinishingUp() {
    const [planPrice, setPlanPrice] = useState('');
    const [totalPrice, setTotalPrice] = useState(0);
    const plan = useFormData(state => state.plan);
    const isMonthly = useFormData(state => state.isMonthly);
    const Additional = useFormData(state => state.Additional);
    const changePlan = useFormData(state => state.changePlan);

    // Popover
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    }
    const handleClose = () => {
        setAnchorEl(null)
    }

    useEffect(() => {
        if (plan === 'arcade') {
            isMonthly
                ? setPlanPrice('+$9/mo')
                : setPlanPrice('+$90/yr')
        } else if (plan === 'advanced') {
            isMonthly
                ? setPlanPrice('+$12/mo')
                : setPlanPrice('+$120/yr')
        } else {
            isMonthly
                ? setPlanPrice('+$15/mo')
                : setPlanPrice('+$150/yr')
        }
    }, [plan])

    useEffect(() => {
        calcTotalPrice()
    }, [Additional, plan])

    const calcTotalPrice = () => {
        let planPrice = 0

        if (isMonthly) {
            // 判斷方案價格
            if (plan == 'arcade') {
                planPrice = 9
            } else if (plan == 'advanced') {
                planPrice = 12
            } else {
                planPrice = 15
            }

            if (Additional.onlineService) { planPrice += 1 };
            if (Additional.largeStroage) { planPrice += 2 };
            if (Additional.customizableProfile) { planPrice += 2 };
            setTotalPrice(planPrice);
        } else {
            // 判斷方案價格
            if (plan == 'arcade') {
                planPrice = 90
            } else if (plan == 'advanced') {
                planPrice = 120
            } else {
                planPrice = 150
            }

            if (Additional.onlineService) { planPrice += 10 };
            if (Additional.largeStroage) { planPrice += 20 };
            if (Additional.customizableProfile) { planPrice += 20 };
            setTotalPrice(planPrice);
        }
    }

    // 依據月費、年費計算，方案+額外內容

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
                Finishing up
            </Typography>

            {/* 副標題 */}
            <Typography
                variant="h2"
                color="text.secondary"
                fontWeight={500}
                fontSize={16}
                letterSpacing={1}
            >
                Double-check everything looks OK before confirming.
            </Typography>

            {/* 摘要 */}
            <Stack
                width={'100%'}
                height={'auto'}
                marginTop={5}
                direction={'column'}
                justifyContent={'start'}
                paddingX={5}
                sx={{
                    bgcolor: 'background.selected',
                    border: 0,
                    borderRadius: 3
                }}
            >
                {/* 方案 */}
                <Stack
                    direction={'row'}
                    justifyContent={'space-between'}
                    alignItems={'center'}
                    paddingY={2}
                    spacing={4}
                    sx={{
                        borderBottom: 1,
                        borderColor: 'text.secondary'
                    }}
                >
                    <Box>
                        <Typography
                            color="text.main"
                            fontWeight={700}
                            sx={{
                                textTransform: 'capitalize'

                            }}
                        >
                            {plan}
                        </Typography>
                        <Typography
                            onClick={handleClick}
                            fontSize={13}
                            sx={{
                                textDecoration: 'underline',
                                cursor: 'pointer',
                                color: '#483eff'
                            }}
                        >
                            Change
                        </Typography>

                    </Box>
                    <Typography
                        fontWeight={700}
                        color='text.main'
                    >
                        {planPrice}

                    </Typography>
                </Stack>

                {/* 額外服務 */}
                <Stack>
                    {/* Online service */}
                    {Additional.onlineService && (
                        <Stack
                            direction={'row'}
                            justifyContent={'space-between'}
                            alignItems={'center'}
                            paddingY={2}
                            spacing={4}
                        >
                            <Typography
                                color="text.secondary"
                                fontWeight={600}
                                sx={{
                                    textTransform: 'capitalize'

                                }}
                            >
                                Online service
                            </Typography>
                            <Typography
                                fontWeight={500}
                                color='text.main'
                            >
                                {isMonthly
                                    ? '+$1/mo'
                                    : '+$10/yr'
                                }
                            </Typography>
                        </Stack>
                    )}

                    {/* 儲存空間 */}
                    {Additional.largeStroage && (
                        <Stack
                            direction={'row'}
                            justifyContent={'space-between'}
                            alignItems={'center'}
                            paddingY={2}
                            spacing={4}
                        >
                            <Typography
                                color="text.secondary"
                                fontWeight={600}
                                sx={{
                                    textTransform: 'capitalize'

                                }}
                            >
                                Larger stroage
                            </Typography>
                            <Typography
                                fontWeight={500}
                                color='text.main'
                            >
                                {isMonthly
                                    ? '+$2/mo'
                                    : '+$20/yr'
                                }
                            </Typography>
                        </Stack>
                    )}

                    {/* 自訂義內容 */}
                    {Additional.largeStroage && (
                        <Stack
                            direction={'row'}
                            justifyContent={'space-between'}
                            alignItems={'center'}
                            paddingY={2}
                            spacing={4}
                        >
                            <Typography
                                color="text.secondary"
                                fontWeight={600}
                                sx={{
                                    textTransform: 'capitalize'

                                }}
                            >
                                Customizable Profile
                            </Typography>
                            <Typography
                                fontWeight={500}
                                color='text.main'
                            >
                                {isMonthly
                                    ? '+$2/mo'
                                    : '+$20/yr'
                                }
                            </Typography>
                        </Stack>
                    )}
                </Stack>
            </Stack>

            <Stack
                paddingX={5}
                paddingY={2}
                direction={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
            >
                <Typography
                    color="text.secondary"
                    fontSize={14}
                    fontWeight={500}
                >
                    {isMonthly
                        ? 'Total (per month)'
                        : 'Total (per yearly)'
                    }
                </Typography>
                <Typography
                    color="primary"
                    fontSize={18}
                    fontWeight={700}
                >
                    {isMonthly
                        ? `+${totalPrice}/mo`
                        : `+${totalPrice}/yr`
                    }
                </Typography>
            </Stack>

            <Popover
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'center'
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'center'
                }}
            >
                <Box paddingTop={1}
                >
                    <Typography fontSize={14} align='center' >Change Your plan</Typography>
                    <Stack
                        paddingX={1}
                        paddingY={2}
                        spacing={1}
                        direction={'column'}
                        alignItems={'center'}
                        sx={{
                            border: 0
                        }}
                    >
                        <Button
                            onClick={() => changePlan('arcade')}
                            color={plan === 'arcade' ? "primary" : 'none'}
                            variant='contained'
                            fullWidth
                        >
                            Arcade
                        </Button>
                        <Button
                            onClick={() => changePlan('advanced')}
                            color={plan === 'advanced' ? "primary" : 'none'}
                            variant='contained'
                            fullWidth
                        >
                            Advanced
                        </Button>
                        <Button
                            onClick={() => changePlan('pro')}
                            color={plan === 'pro' ? "primary" : 'none'}
                            variant='contained'
                            fullWidth
                        >
                            Pro
                        </Button>
                    </Stack>
                </Box>
            </Popover>
        </Box >
    )
}

export default FinishingUp
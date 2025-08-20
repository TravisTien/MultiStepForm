// src/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#483aff', // 你想要的 primary 顏色
            light:"#aea5ff",
        },
        secondary: {
            main: '#bce2fc', // 如果你也想改 secondary 顏色，可以一併設定
        },
        background:{
            main:"#eef5fe",
            selected:"#f7f9fe"
        },
        paper:{
            main:"#ffffff"
        },
        text:{
            main:"#032650",
            light:"#aea5ff",
            secondary:"#adb0b2",
        },
        button:{
            selected:"#022a59"
        }
    },
});

export default theme;
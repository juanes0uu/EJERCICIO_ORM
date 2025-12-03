/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from 'react';
import type { GridColDef } from "@mui/x-data-grid";
import { IconButton, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { esES } from '@mui/x-data-grid/locales';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";



interface DinamicTableProps{
    rows: any[];
    columns : GridColDef[];
    eliminar: (id: number)=>void;
    editar: (row: any)=>void;

}

// componentessssssss
// donde cons hereda la interfaz y sus datos, y luego por parametro los dfinimos
const DinamicTable: React.FC<DinamicTableProps> = ({rows,columns,eliminar, editar})=>{

    const [tableRows, setTableRows] = React.useState<any[]>([]);

    React.useEffect(()=>{
        setTableRows(rows);
    },[rows])

    const columnasBotones = [   
        ...columns, 
        {
            field: "actions",
            headerName: "Acciones",
            width: 200,
            renderCell:(params: any)=>(
                <>
                    <IconButton color='primary' onClick={()=>editar(params.row)}>
                        <EditIcon/>
                    </IconButton>

                    <IconButton color='error' onClick={()=>eliminar(params.row.id)}>
                        <DeleteIcon/>
                    </IconButton>

                </>
            )
        }

    ]

    const paginationModel = {page:0, pageSize: 8};

    return(
        <Paper sx={{height: 600, width:"100%"}} role="region" aria-label='Tabla Dinamica'>
            <DataGrid
                rows={tableRows}
                columns={columnasBotones}
                localeText={esES.components.MuiDataGrid.defaultProps.localeText}
                initialState={{pagination:{paginationModel}}}
                pageSizeOptions={[5,8,10,50,100]}
                disableRowSelectionOnClick
                sx={{border:0}}
            />
                
            

            
        </Paper>
    )
}

export default DinamicTable;
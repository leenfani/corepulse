"use client";

import { Button, Stack } from "@mui/material";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";

export interface DemoCredentials {
  medicalId: number;
  password: string;
}

interface DemoLoginButtonsProps {
  onFill: (credentials: DemoCredentials) => void;
}

export default function DemoLoginButtons({ onFill }: DemoLoginButtonsProps) {
  return (
    <>
      <Stack direction="row" spacing={1.5}>
        <Button
          type="button"
          variant="outlined"
          fullWidth
          startIcon={<LocalHospitalOutlinedIcon />}
          onClick={() => onFill({ medicalId: 1001, password: "nursepass123" })}
          sx={{ textTransform: "none" }}
        >
          Nurse Demo
        </Button>

        <Button
          type="button"
          variant="outlined"
          fullWidth
          startIcon={<PersonOutlineOutlinedIcon />}
          onClick={() =>
            onFill({ medicalId: 2001, password: "patientpass123" })
          }
          sx={{ textTransform: "none" }}
        >
          Patient Demo
        </Button>
      </Stack>
    </>
  );
}

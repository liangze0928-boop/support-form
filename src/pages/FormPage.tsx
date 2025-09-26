import { useForm, Controller, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Container,
  Stack,
  Typography,
  TextField,
  Button,
  IconButton,
  Chip,
  Autocomplete,
} from "@mui/material";

import { useDispatch } from "react-redux";
import { saveForm, clearForm } from "../features/form/formSlice";
import type { AppDispatch } from "../store";
import { useNavigate } from "react-router-dom";

import {
  ISSUE_OPTIONS,
  supportRequestSchema,
  TAG_OPTIONS,
  type SupportRequestFormData,
  type Tag,
} from "../features/form/schema";

import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddIcon from "@mui/icons-material/Add";
import FormCard from "../components/FormCard";

const DEFAULT_VALUES: SupportRequestFormData = {
  fullName: "",
  email: "",
  issueType: ISSUE_OPTIONS[0],
  tags: [],
  steps: [{ description: "" }],
};

export default function FormPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SupportRequestFormData>({
    resolver: zodResolver(supportRequestSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const { fields, append, remove } = useFieldArray({ control, name: "steps" });

  const onSubmit = (data: SupportRequestFormData) => {
    dispatch(saveForm(data));
    navigate("/confirmation");
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <FormCard>
        <Typography component={"h1"} variant="h5" sx={{ mb: 6 }}>
          Support Request Form
        </Typography>

        <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={3}>
            <TextField
              id={"fullName"}
              label="Full Name"
              variant="outlined"
              {...register("fullName")}
              error={!!errors.fullName}
              helperText={errors.fullName?.message ?? ""}
            />
            <TextField
              id={"email"}
              label="Email Address"
              variant="outlined"
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email?.message ?? ""}
            />
            <Controller
              name="issueType"
              control={control}
              render={({ field }) => (
                <TextField
                  select
                  label="Issue Type"
                  SelectProps={{ native: true }}
                  {...field}
                  error={!!errors.issueType}
                  helperText={errors.issueType?.message ?? ""}
                >
                  {ISSUE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </TextField>
              )}
            />
            <Controller
              name="tags"
              control={control}
              defaultValue={[]}
              render={({ field, fieldState }) => (
                <Autocomplete<Tag, true, false, false>
                  multiple
                  options={[...TAG_OPTIONS]}
                  value={field.value ?? []}
                  onChange={(_, v) => field.onChange(v)}
                  freeSolo={false}
                  filterSelectedOptions
                  disableCloseOnSelect
                  isOptionEqualToValue={(o, v) => o === v}
                  getOptionLabel={(o) => o}
                  renderOption={(props, option) => <li {...props}>{option}</li>}
                  renderValue={(selected, getItemProps) => (
                    <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap" }}>
                      {selected.map((opt, index) => {
                        const p = getItemProps({ index });
                        return (
                          <Chip
                            {...p}
                            key={opt}
                            label={opt}
                            size="small"
                            clickable
                            onClick={p.onDelete}
                          />
                        );
                      })}
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Tags"
                      error={!!fieldState.error}
                      helperText={fieldState.error?.message ?? " "}
                    />
                  )}
                />
              )}
            />
          </Stack>
          <Stack spacing={1}>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Typography variant="subtitle1">Steps to Reproduce</Typography>
              <Button
                type="button"
                size="small"
                startIcon={<AddIcon />}
                onClick={() => append({ description: "" })}
              >
                Add step
              </Button>
            </Stack>

            {errors.steps?.message && (
              <Typography color="error" variant="body2" sx={{ mb: 0.5 }}>
                {errors.steps.message}
              </Typography>
            )}

            <Stack spacing={1}>
              {fields.map((field, index) => (
                <Stack
                  key={field.id}
                  direction="row"
                  spacing={1}
                  alignItems="flex-start"
                >
                  <TextField
                    fullWidth
                    label={`Step ${index + 1}`}
                    {...register(`steps.${index}.description` as const)}
                    error={!!errors.steps?.[index]?.description}
                    helperText={
                      errors.steps?.[index]?.description?.message ?? " "
                    }
                  />
                  <IconButton
                    aria-label={`Remove step ${index + 1}`}
                    onClick={() => remove(index)}
                    disabled={fields.length <= 1}
                  >
                    <DeleteOutlineIcon />
                  </IconButton>
                </Stack>
              ))}
            </Stack>
          </Stack>

          <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
            <Button type="submit" variant="contained" disabled={isSubmitting}>
              Submit
            </Button>
            <Button
              type="button"
              variant="outlined"
              onClick={() => {
                reset(DEFAULT_VALUES);
                dispatch(clearForm());
              }}
            >
              Reset
            </Button>
          </Stack>
        </Box>
      </FormCard>
    </Container>
  );
}

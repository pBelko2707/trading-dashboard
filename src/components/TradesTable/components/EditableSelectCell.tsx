import React, { useState } from 'react';
import { MenuItem, Select } from '@mui/material';
import ArrowIcon from '../../../../public/icons/cheveron-down.svg';
import EditIcon from '../../../../public/icons/edit.svg';
import {
  CustomBodyTableCell,
  WrapperEdit,
  WrapperIconEdit,
  Ellipsis,
} from '@/components/TradesTable/TradesTable';
interface EditableSelectCellProps {
  value: string;
  options: string[];
  onChange: (val: string) => void;
}
const EditableSelectCell: React.FC<EditableSelectCellProps> = ({
  value,
  options,
  onChange,
}) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  const handleSave = () => {
    setEditing(false);
    if (draft !== value) onChange(draft);
  };

  return (
    <CustomBodyTableCell onClick={() => !editing && setEditing(true)}>
      {editing ? (
        <Select
          value={draft}
          onChange={(e) => setDraft(e.target.value as string)}
          onBlur={handleSave}
          autoFocus
          size="small"
          IconComponent={ArrowIcon}
        >
          {options.map((opt) => (
            <MenuItem key={opt} value={opt}>
              {opt}
            </MenuItem>
          ))}
        </Select>
      ) : (
        <WrapperEdit>
          <Ellipsis>{value}</Ellipsis>
          <WrapperIconEdit>
            <EditIcon />
          </WrapperIconEdit>
        </WrapperEdit>
      )}
    </CustomBodyTableCell>
  );
};

export default EditableSelectCell;

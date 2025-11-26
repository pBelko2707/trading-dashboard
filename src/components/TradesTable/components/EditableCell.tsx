import React, { useState } from 'react';
import EditIcon from '../../../../public/icons/edit.svg';
import {
  CustomBodyTableCell,
  CustomTextField,
  WrapperIconEdit,
  BlockContent,
  BlockTime,
  WrapperEdit,
} from '@/components/TradesTable/TradesTable';

interface EditableCellProps {
  value: string;
  ratio?: string;
  onChange: (val: string) => void;
}

const EditableCell: React.FC<EditableCellProps> = ({
  value,
  onChange,
  ratio,
}) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<string>(value);
  const handleSave = () => {
    setEditing(false);
    if (draft !== value) {
      onChange(draft);
    }
  };

  return (
    <CustomBodyTableCell onClick={() => !editing && setEditing(true)}>
      {editing ? (
        <CustomTextField
          value={draft}
          size="small"
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
        />
      ) : (
        <WrapperEdit style={{ justifyContent: 'right' }}>
          <BlockContent>
            <div>{value}</div>
            {ratio && <BlockTime>{ratio}</BlockTime>}
          </BlockContent>
          <WrapperIconEdit>
            <EditIcon />
          </WrapperIconEdit>
        </WrapperEdit>
      )}
    </CustomBodyTableCell>
  );
};

export default EditableCell;

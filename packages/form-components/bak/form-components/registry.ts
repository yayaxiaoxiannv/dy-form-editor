import { DInput } from './DInput';
import { DDate } from './DDate';
import { DDateRange } from './DDateRange';
import { DSelect } from './DSelect';
import { DRadio } from './DRadio';
import { DTextArea } from './DTextArea';
import { DNumberInput } from './DNumberInput';
import { DFormBlock } from './FormBlock';
import { DTable } from './DTable';
import { DFile } from './DFile';

export const FormTypeRender: Record<string, React.FC<any>> = {
    text: DInput,
    textArea: DTextArea,
    number: DNumberInput,
    date: DDate,
    dateRange: DDateRange,
    select: DSelect,
    radio: DRadio,
    formBlock: DFormBlock,
    table: DTable,
    file: DFile,
};
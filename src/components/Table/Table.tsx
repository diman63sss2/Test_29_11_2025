import React from 'react';
import './Table.css';

export interface TableCellStyle {
  padding?: string;
  width?: string;
  minWidth?: string;
  height?: string;
  fontSize?: string;
  fontWeight?: string | number;
  color?: string;
  textAlign?: 'left' | 'right' | 'center';
  backgroundColor?: string;
  borderBottom?: string;
  borderRight?: string;
}

export interface TableHeaderStyle extends TableCellStyle {
  background?: string;
}

export interface TableRowStyle {
  backgroundColor?: string;
  hoverBackgroundColor?: string;
}

export interface TableColumn {
  key: string;
  label?: string;
  sortable?: boolean;
  sortKey?: string;
  className?: string;
  headerClassName?: string;
  renderHeader?: (column: TableColumn, sortField?: string, sortDirection?: 'asc' | 'desc') => React.ReactNode;
  onClick?: () => void;
  width?: string;
  minWidth?: string;
}

export interface TableProps {
  children?: React.ReactNode;
  columns?: TableColumn[];
  sortField?: string;
  sortDirection?: 'asc' | 'desc';
  className?: string;
  wrapperClassName?: string;
  headerStyle?: TableHeaderStyle;
  rowStyle?: TableRowStyle;
  cellStyle?: TableCellStyle;
  headerCellStyle?: TableCellStyle;
  bodyCellStyle?: TableCellStyle;
  borderColor?: string;
  borderRadius?: string;
  borderWidth?: string;
}

const Table: React.FC<TableProps> = ({
  children,
  columns,
  sortField,
  sortDirection,
  className = '',
  wrapperClassName = '',
  headerStyle,
  rowStyle,
  cellStyle,
  headerCellStyle,
  bodyCellStyle,
  borderColor = '#E7E7F5',
  borderRadius = '0',
  borderWidth = '1px',
}) => {
  // Вычисляем значения для CSS переменных(ооочень монструозно, делал наспех :(  )
  const headerBg = headerStyle?.background || headerStyle?.backgroundColor || '#f5f5f5';
  const headerPadding = headerCellStyle?.padding || cellStyle?.padding || '12px';
  const headerFontSize = headerCellStyle?.fontSize || cellStyle?.fontSize || '14px';
  const headerFontWeight = String(headerCellStyle?.fontWeight || cellStyle?.fontWeight || 600);
  const headerColor = headerCellStyle?.color || cellStyle?.color || '#666';
  const headerTextAlign = headerCellStyle?.textAlign || cellStyle?.textAlign || 'left';
  const headerBorderBottom = headerCellStyle?.borderBottom || cellStyle?.borderBottom || '2px solid #e0e0e0';
  const headerBorderRight = headerCellStyle?.borderRight || cellStyle?.borderRight || '1px solid #e0e0e0';
  const headerWidth = headerCellStyle?.width || cellStyle?.width || '';
  const headerMinWidth = headerCellStyle?.minWidth || cellStyle?.minWidth || '';
  const headerHeight = headerCellStyle?.height || cellStyle?.height || '';

  const bodyPadding = bodyCellStyle?.padding || cellStyle?.padding || '12px';
  const bodyFontSize = bodyCellStyle?.fontSize || cellStyle?.fontSize || '14px';
  const bodyFontWeight = String(bodyCellStyle?.fontWeight || cellStyle?.fontWeight || 'normal');
  const bodyColor = bodyCellStyle?.color || cellStyle?.color || '#333';
  const bodyTextAlign = bodyCellStyle?.textAlign || cellStyle?.textAlign || 'left';
  const bodyBorderBottom = bodyCellStyle?.borderBottom || cellStyle?.borderBottom || '1px solid #e0e0e0';
  const bodyBorderRight = bodyCellStyle?.borderRight || cellStyle?.borderRight || '1px solid #e0e0e0';
  const bodyWidth = bodyCellStyle?.width || cellStyle?.width || '';
  const bodyMinWidth = bodyCellStyle?.minWidth || cellStyle?.minWidth || '';
  const bodyHeight = bodyCellStyle?.height || cellStyle?.height || '';

  const rowBg = rowStyle?.backgroundColor || '';
  const rowHoverBg = rowStyle?.hoverBackgroundColor || '';

  const tableStyle: React.CSSProperties = {
    border: `${borderWidth} solid ${borderColor}`,
    borderRadius,
    '--header-bg': headerBg,
    '--header-padding': headerPadding,
    '--header-font-size': headerFontSize,
    '--header-font-weight': headerFontWeight,
    '--header-color': headerColor,
    '--header-text-align': headerTextAlign,
    '--header-border-bottom': headerBorderBottom,
    '--header-border-right': headerBorderRight,
    '--header-width': headerWidth,
    '--header-min-width': headerMinWidth,
    '--header-height': headerHeight,
    '--body-padding': bodyPadding,
    '--body-font-size': bodyFontSize,
    '--body-font-weight': bodyFontWeight,
    '--body-color': bodyColor,
    '--body-text-align': bodyTextAlign,
    '--body-border-bottom': bodyBorderBottom,
    '--body-border-right': bodyBorderRight,
    '--body-width': bodyWidth,
    '--body-min-width': bodyMinWidth,
    '--body-height': bodyHeight,
    '--row-bg': rowBg,
    '--row-hover-bg': rowHoverBg,
  } as React.CSSProperties;

  const wrapperStyle: React.CSSProperties = {
    borderRadius: borderRadius !== '0' ? borderRadius : undefined,
  };

  const renderHeader = () => {
    if (!columns || columns.length === 0) {
      return children;
    }

    return (
      <>
        <thead>
          <tr>
            {columns.map((column) => {
              const isActive = column.sortable && sortField === (column.sortKey || column.key);
              const headerClassName = [
                column.headerClassName || '',
                column.className || '',
                column.sortable ? 'table-sortable' : '',
                isActive ? `active ${sortDirection || ''}` : '',
              ]
                .filter(Boolean)
                .join(' ');

              const thStyle: React.CSSProperties = {
                width: column.width,
                minWidth: column.minWidth,
              };

              return (
                <th
                  key={column.key}
                  className={headerClassName}
                  style={thStyle}
                  onClick={column.onClick}
                >
                  {column.renderHeader
                    ? column.renderHeader(column, sortField, sortDirection)
                    : column.label}
                </th>
              );
            })}
          </tr>
        </thead>
        {children}
      </>
    );
  };

  return (
    <div className={`table-wrapper ${wrapperClassName}`} style={wrapperStyle}>
      <table className={`table ${className}`} style={tableStyle}>
        {renderHeader()}
      </table>
    </div>
  );
};

export default Table;

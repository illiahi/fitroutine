import styled from "styled-components";

import { EXERCISE_CATEGORIES } from "@constants/categories";

interface CategoryProps {
  category: string;
  onCategoryChange: (value: string) => void;
}

const Categories = ({ category, onCategoryChange }: CategoryProps) => {
  return (
    <List>
      {EXERCISE_CATEGORIES.map(({ code, name }) => {
        return (
          <Item
            type="button"
            key={code}
            data-active={code === category}
            onClick={() => onCategoryChange(code)}
          >
            {name}
          </Item>
        );
      })}
    </List>
  );
};

const List = styled.div`
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  white-space: nowrap;
  padding-bottom: 12px;
  margin-right: -20px;
  padding-right: 20px;
  gap: 8px;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const Item = styled.button`
  height: 36px;
  font-size: 13px;
  font-weight: bold;
  line-height: 1;
  color: #64748b;
  border-radius: 30px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: 0 14px;
  flex-shrink: 0;

  &[data-active="true"] {
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.primaryLight};
  }
`;

export default Categories;

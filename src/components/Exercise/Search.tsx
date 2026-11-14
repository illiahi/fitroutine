import styled from "styled-components";

import SearchIc from "@images/common/ic_common_search.svg";

interface searchProps {
  keyword: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Search = ({ keyword, onChange }: searchProps) => {
  return (
    <SearchBox>
      <SearchInput
        type="text"
        name="search"
        placeholder="운동 이름 검색"
        value={keyword}
        onChange={onChange}
      />
    </SearchBox>
  );
};

const SearchBox = styled.div`
  width: 100%;
  margin-bottom: 12px;
`;

const SearchInput = styled.input`
  width: 100%;
  height: 48px;
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  color: #64748b;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: url("${SearchIc}") no-repeat;
  background-position: 14px center;
  background-size: 20px 20px;
  padding: 14px 14px 14px 44px;
  outline: none;

  &:placeholder {
    color: inherit;
  }
`;

export default Search;

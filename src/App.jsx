// App 컴포넌트
// - 공통 레이아웃(MainLayout)을 렌더. MainLayout 내부에 Outlet이 있어 현재 path에 맞는 페이지가 그 자리에 렌더됨
// - ScrollToTop: 페이지 전환 시 스크롤을 맨 위로 올림 (SPA는 주소만 바뀌어 스크롤이 유지되므로)
import MainLayout from "./components/layout/MainLayout";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      <ScrollToTop />
      <MainLayout />
    </>
  );
}

export default App;

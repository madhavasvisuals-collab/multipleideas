import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Coaching from "./pages/Coaching";
import Books from "./pages/Books";
import Upskill from "./pages/Upskill";
import HarshTruth from "./pages/HarshTruth";
import CourseDetail from "./pages/CourseDetail";
import BookDetail from "./pages/BookDetail";
import WorkshopDetail from "./pages/WorkshopDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/coaching" element={<Coaching />} />
            <Route path="/books" element={<Books />} />
            <Route path="/upskill" element={<Upskill />} />
            <Route path="/harsh-truth" element={<HarshTruth />} />
            <Route path="/course/:courseId" element={<CourseDetail />} />
            <Route path="/book/:bookId" element={<BookDetail />} />
            <Route path="/workshop/:workshopId" element={<WorkshopDetail />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
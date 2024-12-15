import { getPostByCategory } from "@/modules/pages/get-post";
import { notFound } from "next/navigation";
import ClientCommopment from "./client";
import { LayoutMain } from "../layout";

export default async function Page({ }) {

  const posts = await getPostByCategory('1069f4b5ee864bb3bd7d2b462e405882');

  const celebrities = [
    { avatarUrl: 'https://cdn.builder.io/api/v1/image/assets/TEMP/07d7b579f486e3642e12d0d935e0c50a7fe88f7936910a3098ab5ef8763de2de?placeholderIfAbsent=true&apiKey=66c428868fbc4575a9d92650376cd1ae', displayName: 'Tóc Tiên', role: 'Ca sĩ' },
    { avatarUrl: 'https://cdn.builder.io/api/v1/image/assets/TEMP/b9ddb84f4915c546a9b24fa42447a5f8b7e8d3ff7226989e4143483e8a381f46?placeholderIfAbsent=true&apiKey=66c428868fbc4575a9d92650376cd1ae', displayName: 'Ngô Thanh Vân', role: 'Diễn viên' },
    { avatarUrl: 'https://cdn.builder.io/api/v1/image/assets/TEMP/a647738a5ac7094817305adde3c454f75889f7e4fbe96e117788fa4cb2d191a1?placeholderIfAbsent=true&apiKey=66c428868fbc4575a9d92650376cd1ae', displayName: 'Nguyễn Cao Kỳ Duyên', role: 'Hoa hậu' },
    { avatarUrl: 'https://cdn.builder.io/api/v1/image/assets/TEMP/a512027386cb088adc57c115b69a8169ab989573a9d3c94e78dd7ba0fd2a7f5d?placeholderIfAbsent=true&apiKey=66c428868fbc4575a9d92650376cd1ae', displayName: 'Hà Trí Quang', role: 'Diễn viên' },
    { avatarUrl: 'https://cdn.builder.io/api/v1/image/assets/TEMP/cd30911e11651913a09575e9f5f333ff2820420de4b243aa89c380e63cd7b1a6?placeholderIfAbsent=true&apiKey=66c428868fbc4575a9d92650376cd1ae', displayName: 'Hòa Hiệp', role: 'Diễn viên' },
  ];
  if (!posts) {
    return notFound();
  }

  return (
    <LayoutMain>
      <ClientCommopment posts={posts} celebrities={celebrities} />
    </LayoutMain>
  );
}

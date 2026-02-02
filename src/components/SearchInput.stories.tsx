import type { Meta, StoryObj } from "@storybook/react-vite";

import { fn, userEvent, within } from "storybook/test";

import { SearchInput } from "./SearchInput";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
// const meta = {

//   title: "Components/Form/SearchInput",
//   component: SearchInput,
//   parameters: {
//     // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
//     layout: "padded",
//   },
//   // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
//   // tags: ["autodocs"],
//   // More on argTypes: https://storybook.js.org/docs/api/argtypes
//   // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#story-args
//   args: { onButtonClick: fn() },
// } satisfies Meta<typeof SearchInput>;

const meta = {
  title: "Example/SearchInput",
  component: SearchInput,
  decorators: [
    (Story) => (
      <div style={{ padding: "20px", backgroundColor: "#924141" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
  args: {
    value: "Search term",
    onButtonClick: fn(),
  },
};

export const Empty: Story = {
  args: {
    value: "",
    onButtonClick: fn(),
  },
};

export const LongText: Story = {
  args: {
    value:
      "これは非常に長いテキストです。どう表示されるか確認しましょう。aaaaa",
    onButtonClick: fn(),
  },
};

export const ClickTest: Story = {
  args: {
    value: "test",
    onButtonClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    await userEvent.click(button);
    // args.onButtonClick が呼ばれたことを確認できる
  },
};

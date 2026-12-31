import { render, queries, within, RenderOptions } from '@testing-library/react';
import React, { ReactElement } from 'react';
import userEvent from '@testing-library/user-event';

const allQueries = queries;

type ClickOptions = Parameters<typeof userEvent.click>[1];
type TypeOptions = Parameters<typeof userEvent.type>[2];

const AllTheProviders = ({ children }: { children: React.ReactNode }) => <div>{children}</div>;

const customScreen = within(document.body, allQueries);
const customWithin = (element: HTMLElement) => within(element, allQueries);
const customRender = (ui: ReactElement, options?: Omit<RenderOptions, 'queries'>) =>
  render(ui, { wrapper: AllTheProviders, queries: allQueries, ...options });

const click = async (element: Element, options?: ClickOptions) => userEvent.click(element, options);
const clear = async (element: Element) => userEvent.clear(element);
const type = async (element: Element, text: string, options?: TypeOptions) => userEvent.type(element, text, options);

export { customScreen as screen, customWithin as within, customRender as render, click, type, clear };

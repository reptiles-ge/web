import type { ImagesBinding } from "../env";

export type FakeImages = ImagesBinding & {
  calls: () => Array<{ quality: number; transform: unknown }>;
  fail: (error: Error | null) => void;
};

export function fakeImages(
  sizeForQuality: (quality: number) => number = () => 1000,
): FakeImages {
  const calls: Array<{ quality: number; transform: unknown }> = [];
  let failure: Error | null = null;

  return {
    calls: () => [...calls],
    fail: (error) => {
      failure = error;
    },
    input() {
      let transform: unknown;
      const handle = {
        output: ({ quality }: { quality: number }) => {
          calls.push({ quality, transform });
          if (failure) return Promise.reject(failure);
          const bytes = new Uint8Array(sizeForQuality(quality)).fill(quality);
          return Promise.resolve({
            response: () =>
              new Response(bytes, {
                headers: { "Content-Type": "image/jpeg" },
              }),
          });
        },
        transform: (options: unknown) => {
          transform = options;
          return handle;
        },
      };
      return handle;
    },
  };
}

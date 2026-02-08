import { useQuery } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { MiningRig } from '../../backend';

export function useGetRig(rigName: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<MiningRig | null>({
    queryKey: ['rig', rigName],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getRig(rigName);
    },
    enabled: !!actor && !actorFetching && !!rigName,
  });
}

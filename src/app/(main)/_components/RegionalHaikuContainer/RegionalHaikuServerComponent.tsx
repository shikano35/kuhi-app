import { getMonuments } from '@/lib/kuhi-api';
import { RegionalHaikuClientComponent } from './RegionalHaikuClientComponent';
import { MonumentWithRelations } from '@/types/definitions/api';

const REGIONS = [
  '北海道',
  '東北',
  '関東甲信',
  '東海',
  '北陸',
  '近畿',
  '中国',
  '四国',
  '九州',
  '沖縄',
];

export async function RegionalHaikuServerComponent() {
  try {
    await getMonuments({ limit: 1 });
  } catch {
    return [];
  }

  try {
    const regionMonumentsMap: Record<string, MonumentWithRelations[]> = {};

    for (const region of REGIONS) {
      try {
        const monuments = await getMonuments({
          region,
          limit: 6,
        });
        regionMonumentsMap[region] = monuments;
        await new Promise((resolve) => setTimeout(resolve, 100));
      } catch {
        regionMonumentsMap[region] = [];
      }
    }

    // 初期表示用の全体データ
    let initialMonuments: MonumentWithRelations[] = [];
    try {
      initialMonuments = await getMonuments({ limit: 6 });
    } catch {
      const firstRegionWithData = Object.values(regionMonumentsMap).find(
        (monuments) => monuments.length > 0
      );
      initialMonuments = firstRegionWithData
        ? firstRegionWithData.slice(0, 6)
        : [];
    }

    return (
      <RegionalHaikuClientComponent
        initialMonuments={initialMonuments}
        regionMonumentsMap={regionMonumentsMap}
        regions={REGIONS}
      />
    );
  } catch {
    const emptyRegionMonumentsMap = REGIONS.reduce(
      (acc, region) => {
        acc[region] = [];
        return acc;
      },
      {} as Record<string, MonumentWithRelations[]>
    );

    return (
      <RegionalHaikuClientComponent
        initialMonuments={[]}
        regionMonumentsMap={emptyRegionMonumentsMap}
        regions={REGIONS}
      />
    );
  }
}

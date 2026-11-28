import Page from '@valenced/components/Page'
import TableRowAssetIcon from '@valenced/components/TableRowAssetIcon'
import { Design } from '@valenced/discord/design'
import type { PluginSettingsComponent } from '@valenced/plugins/types'
import { DEFAULT_SETTINGS, type Settings } from './shared'

const { Stack, TableRowGroup, TableSwitchRow } = Design

const SettingsComponent: PluginSettingsComponent<{ jsonStorage: Settings }> = ({ api }) => {
	const { enabled } = { ...DEFAULT_SETTINGS, ...api.jsonStorage.use() }
	return (
		<Page>
			<Stack spacing={24}>
				<TableRowGroup>
					<TableSwitchRow
						icon={<TableRowAssetIcon name="EmojiSmilingFaceWithHeartsIcon" />}
						label="UwUify my messages"
						subLabel="Messages you send are uwuified. Links, code, mentions and emoji are left alone."
						value={enabled}
						onValueChange={enabled => api.jsonStorage.set({ enabled })}
					/>
				</TableRowGroup>
			</Stack>
		</Page>
	)
}

export default SettingsComponent

import { ToastActionCreators } from '@valenced/discord/actions'
import { getModules } from '@valenced/modules/finders'
import { withProps } from '@valenced/modules/finders/filters'
import { instead } from '@valenced/patcher'
import SettingsComponent from './settings'
import { DEFAULT_SETTINGS, type Settings } from './shared'
import { uwuify } from './uwuify'

interface MessageActions {
	sendMessage(channelId: string, message: { content?: string }, ...rest: unknown[]): unknown
	receiveMessage: unknown
}

export default plugin<{ jsonStorage: Settings }>({
	jsonStorage: { load: true, default: DEFAULT_SETTINGS },
	SettingsComponent,
	start({ cleanup, jsonStorage, commands }: any) {
		cleanup(
			commands.commands.registerCommand({
				name: 'uwuify',
				description: 'Turn UwUify on or off. Leave it empty to switch.',
				options: [
					{
						name: 'enabled',
						description: 'On or off. Leave empty to switch.',
						type: 5, // BOOLEAN
						required: false,
					},
				],
				execute: (args: { value?: boolean }[]) => {
					const current = jsonStorage.cache?.enabled ?? DEFAULT_SETTINGS.enabled
					const enabled = args[0]?.value ?? !current
					jsonStorage.set({ enabled })
					ToastActionCreators.open('uwuify-toggle', {
						text: `UwUify is ${enabled ? 'on' : 'off'}`,
					})
				},
			}),
		)
		cleanup(
			getModules(withProps<MessageActions>('sendMessage', 'receiveMessage'), messages => {
				cleanup(
					instead(messages, 'sendMessage', function (args, original) {
						const message = args[1]
						const enabled = jsonStorage.cache?.enabled ?? DEFAULT_SETTINGS.enabled
						if (enabled && typeof message?.content === 'string')
							args[1] = { ...message, content: uwuify(message.content) }
						return Reflect.apply(original, this, args)
					}),
				)
			}),
		)
	},
})

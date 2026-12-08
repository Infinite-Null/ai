/**
 * Selection summary and bulk controls shared by creation and update proposals.
 */

/**
 * WordPress dependencies
 */
import { Button } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';

/**
 * Shows what will be included before the person reaches the approval button.
 *
 * @param props            Component props.
 * @param props.selected   Selected item keys.
 * @param props.total      Total number of proposed items.
 * @param props.selectable Keys eligible for bulk selection.
 * @param props.onSelect   Replaces the selected keys.
 * @param props.disabled   Whether an approval is in progress.
 * @return The selection controls.
 */
export default function ProposalSelection( {
	selected,
	total,
	selectable,
	onSelect,
	disabled,
}: {
	selected: string[];
	total: number;
	selectable: string[];
	onSelect: ( keys: string[] ) => void;
	disabled: boolean;
} ) {
	const allSelected =
		selectable.length > 0 &&
		selectable.every( ( key ) => selected.includes( key ) );

	return (
		<div className="ai-workspace__proposal-selection">
			<span role="status" aria-atomic="true">
				{ sprintf(
					/* translators: 1: selected items, 2: total proposed items. */
					__( '%1$d of %2$d selected', 'ai' ),
					selected.length,
					total
				) }
			</span>
			{ selectable.length > 0 && (
				<Button
					variant="link"
					disabled={ disabled }
					onClick={ () =>
						onSelect(
							allSelected
								? selected.filter(
										( key ) => ! selectable.includes( key )
									)
								: [
										...selected,
										...selectable.filter(
											( key ) =>
												! selected.includes( key )
										),
									]
						)
					}
				>
					{ allSelected
						? __( 'Select none', 'ai' )
						: __( 'Select all', 'ai' ) }
				</Button>
			) }
			{ 0 === selected.length && (
				<p className="ai-workspace__proposal-hint">
					{ __( 'Select at least one item to continue.', 'ai' ) }
				</p>
			) }
		</div>
	);
}
